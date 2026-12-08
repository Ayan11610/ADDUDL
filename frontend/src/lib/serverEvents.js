// Window events through which the API client reaches app-wide screens: the top-bar loader
// (load-TopBar ERR-16h) follows the requests in flight, and a server error opens ERR-04 or ERR-05.
export const REQUESTS_EVENT = 'adds:requests';
export const SERVER_ERROR_EVENT = 'adds:server-error';

let pending = 0;

const announce = () => window.dispatchEvent(new CustomEvent(REQUESTS_EVENT, { detail: pending }));

export function trackRequest(promise) {
  pending += 1;
  announce();
  return promise.finally(() => {
    pending -= 1;
    announce();
  });
}

export const reportServerError = (status) => window.dispatchEvent(
  new CustomEvent(SERVER_ERROR_EVENT, { detail: status === 503 ? 503 : 500 }),
);

export const isServerError = (error) => error?.status >= 500;
