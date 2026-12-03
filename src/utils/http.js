const HTML_HEADERS = { 'Content-Type': 'text/html; charset=utf-8' };

export function sendHtml(response, status, html) {
  response.writeHead(status, HTML_HEADERS);
  response.end(html);
}

export function sendJson(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
}

export function sendRedirect(response, location) {
  response.writeHead(302, { Location: location });
  response.end();
}


export function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';

    request.on('data', (chunk) => {
      body += chunk;
    });

    request.on('end', () => resolve(body));
    request.on('error', reject);
  });
}


export async function readFormBody(request) {
  const body = await readBody(request);
  return new URLSearchParams(body);
}
