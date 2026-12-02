import { pool } from '../config/db.js';

const NETWORK_SQL = `
  SELECT l.id AS line_id, l.line_number, l.name AS line_name, l.color,
         COALESCE(a.severity, 'normal') AS status,
         s.id AS station_id, s.name AS station_name,
         s.latitude, s.longitude, ls.stop_order
  FROM metro_lines l
  LEFT JOIN alerts a ON a.id = (
    SELECT a1.id
    FROM alerts a1
    WHERE a1.metro_line_id = l.id
    ORDER BY a1.created_at DESC, a1.id DESC
    LIMIT 1
  )
  LEFT JOIN line_stations ls ON ls.metro_line_id = l.id
  LEFT JOIN stations s ON s.id = ls.station_id
  ORDER BY l.line_number, ls.stop_order
`;

export async function findStations(term) {
  const search = term.trim();
  if (!search) {
    return [];
  }

  const [rows] = await pool.query(
    `SELECT s.id, s.name,
            GROUP_CONCAT(DISTINCT CONCAT(l.line_number, ' ', l.name) ORDER BY l.line_number SEPARATOR '|') AS line_labels
     FROM stations s
     INNER JOIN line_stations ls ON ls.station_id = s.id
     INNER JOIN metro_lines l ON l.id = ls.metro_line_id
     WHERE s.name LIKE ? OR l.name LIKE ?
     GROUP BY s.id, s.name
     ORDER BY s.name
     LIMIT 10`,
    [`%${search}%`, `%${search}%`]
  );

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    lineLabels: String(row.line_labels).split('|').map((label) => {
      const [number, ...name] = label.split(' ');
      return `Linha ${number} ${name.join(' ').replace(/^./, (letter) => letter.toLocaleUpperCase('pt-BR'))}`;
    }),
  }));
}

export async function findNetwork() {
  const [rows] = await pool.query(NETWORK_SQL);
  const linesById = new Map();
  const stationsById = new Map();

  for (const row of rows) {
    let line = linesById.get(row.line_id);
    if (!line) {
      line = {
        id: row.line_id,
        lineNumber: row.line_number,
        name: row.line_name.charAt(0).toLocaleUpperCase('pt-BR') + row.line_name.slice(1),
        color: row.color,
        status: row.status,
        stations: [],
      };
      linesById.set(row.line_id, line);
    }

    if (row.station_id === null) {
      continue;
    }

    const station = {
      id: row.station_id,
      name: row.station_name,
      latitude: row.latitude,
      longitude: row.longitude,
      stopOrder: row.stop_order,
    };
    line.stations.push(station);
    stationsById.set(station.id, station);
  }

  return {
    lines: [...linesById.values()],
    stations: [...stationsById.values()].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')),
  };
}

export async function planRoute(originId, destinationId) {
  const network = await findNetwork();
  const { lines } = network;
  const lineById = new Map(lines.map((line) => [line.id, line]));
  const linesByStation = new Map();

  for (const line of lines) {
    for (let index = 0; index < line.stations.length; index += 1) {
      const station = line.stations[index];
      const memberships = linesByStation.get(station.id) ?? [];
      memberships.push({ line, index });
      linesByStation.set(station.id, memberships);
    }
  }

  const originLines = linesByStation.get(originId) ?? [];
  const destinationExists = linesByStation.has(destinationId);
  if (!originLines.length || !destinationExists) {
    return { available: false, reason: 'station-not-found' };
  }

  const availableOriginLines = originLines.filter(({ line }) => line.status !== 'critical');
  if (!availableOriginLines.length) {
    return { available: false, reason: 'origin-closed' };
  }

  const queue = [];
  const distances = new Map();
  const previous = new Map();
  const stateFor = (stationId, lineId) => `${stationId}:${lineId}`;

  for (const { line } of availableOriginLines) {
    const key = stateFor(originId, line.id);
    distances.set(key, 0);
    queue.push({ key, stationId: originId, lineId: line.id, cost: 0 });
  }

  let destinationKey = null;
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift();
    if (current.cost !== distances.get(current.key)) {
      continue;
    }
    if (current.stationId === destinationId) {
      destinationKey = current.key;
      break;
    }

    const line = lineById.get(current.lineId);
    const index = line.stations.findIndex((station) => station.id === current.stationId);
    const neighbors = [line.stations[index - 1], line.stations[index + 1]].filter(Boolean);

    for (const neighbor of neighbors) {
      const cost = current.cost + 1 + (line.status === 'warning' ? 3 : 0);
      const key = stateFor(neighbor.id, line.id);
      if (cost < (distances.get(key) ?? Infinity)) {
        distances.set(key, cost);
        previous.set(key, { from: current.key, type: 'travel' });
        queue.push({ key, stationId: neighbor.id, lineId: line.id, cost });
      }
    }

    for (const { line: transferLine } of linesByStation.get(current.stationId) ?? []) {
      if (transferLine.id === line.id || transferLine.status === 'critical') {
        continue;
      }
      const cost = current.cost + 8 + (transferLine.status === 'warning' ? 3 : 0);
      const key = stateFor(current.stationId, transferLine.id);
      if (cost < (distances.get(key) ?? Infinity)) {
        distances.set(key, cost);
        previous.set(key, { from: current.key, type: 'transfer' });
        queue.push({ key, stationId: current.stationId, lineId: transferLine.id, cost });
      }
    }
  }

  if (!destinationKey) {
    return {
      available: false,
      reason: lines.some((line) => line.status === 'critical') ? 'network-disrupted' : 'no-connection',
    };
  }

  const stateByKey = new Map();
  for (const [key, distance] of distances) {
    const separator = key.lastIndexOf(':');
    stateByKey.set(key, {
      stationId: Number(key.slice(0, separator)),
      lineId: Number(key.slice(separator + 1)),
      cost: distance,
    });
  }

  const path = [];
  let cursor = destinationKey;
  while (cursor) {
    path.push({ state: stateByKey.get(cursor), edge: previous.get(cursor)?.type ?? null });
    cursor = previous.get(cursor)?.from ?? null;
  }
  path.reverse();

  const stationIds = [];
  const lineIds = [];
  const routeSegments = [];
  let transfers = 0;
  for (const step of path) {
    let segment = routeSegments[routeSegments.length - 1];
    if (!segment || segment.lineId !== step.state.lineId) {
      segment = { lineId: step.state.lineId, stationIds: [] };
      routeSegments.push(segment);
    }
    if (segment.stationIds[segment.stationIds.length - 1] !== step.state.stationId) {
      segment.stationIds.push(step.state.stationId);
    }

    if (stationIds[stationIds.length - 1] !== step.state.stationId) {
      stationIds.push(step.state.stationId);
    }
    if (lineIds[lineIds.length - 1] !== step.state.lineId) {
      lineIds.push(step.state.lineId);
    }
    if (step.edge === 'transfer') {
      transfers += 1;
    }
  }

  const stationById = new Map(network.stations.map((station) => [station.id, station]));
  const routeLines = lineIds.map((id) => {
    const line = lineById.get(id);
    return {
      id: line.id,
      lineNumber: line.lineNumber,
      name: line.name,
      color: line.color,
      status: line.status,
    };
  });
  const segments = routeSegments.map((segment) => {
    const line = lineById.get(segment.lineId);
    return {
      lineNumber: line.lineNumber,
      name: line.name,
      color: line.color,
      stations: segment.stationIds.map((id) => stationById.get(id)),
    };
  });

  return {
    available: true,
    origin: stationById.get(originId),
    destination: stationById.get(destinationId),
    stations: stationIds.map((id) => stationById.get(id)),
    lines: routeLines,
    segments,
    transfers,
    stops: Math.max(0, stationIds.length - 1),
    status: routeLines.some((line) => line.status === 'warning') ? 'warning' : 'normal',
  };
}
