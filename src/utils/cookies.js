
export function readCookies(request) {
  const cookies = {};

  for (const pair of (request.headers.cookie ?? '').split(';')) {
    const [name, ...rest] = pair.trim().split('=');

    if (name) {
      cookies[name] = decodeURIComponent(rest.join('='));
    }
  }

  return cookies;
}




export function sessionCookie(token, maxAgeSeconds) {
  return `session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}`;
}


export function expiredSessionCookie() {
  return 'session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0';
}
