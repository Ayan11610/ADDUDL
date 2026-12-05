// Timing for the branded loading screen and for requests that must not wait forever.
// BRAND_LOADER_MIN_MS: after login and logout the loader stays at least this long, so the brand is
// seen even when the request is quick. It is not used on first load or refresh (no added delay).
export const BRAND_LOADER_MIN_MS = 1500;
export const REQUEST_TIMEOUT_MS = 15000;
export const NETWORK_FAILURE = 'Could not reach ADDS. Check your connection and try again.';

export class NetworkError extends Error {}

export const wait = (ms) => new Promise((resolve) => {
  setTimeout(resolve, Math.max(0, ms));
});

// Rejects with a NetworkError if the promise has not settled in time.
export function withTimeout(promise, ms = REQUEST_TIMEOUT_MS) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new NetworkError('timeout')), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

// fetch throws a TypeError when the network is down; withTimeout throws a NetworkError.
export const isNetworkFailure = (error) => error instanceof NetworkError || error instanceof TypeError;
