import { ApiError } from "@/lib/api-error";

const DEFAULT_TIMEOUT_MS = 12_000;
const RENDER_TIMEOUT_MS = 90_000;
const RETRY_DELAYS_MS = [0, 700, 1_400];

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function isRenderHostedApi(apiUrl: string) {
  return apiUrl.includes("onrender.com");
}

function isWakeRetryable(error: unknown): boolean {
  if (error instanceof ApiError) {
    return error.status === 502 || error.status === 503 || error.status === 504;
  }
  if (error instanceof DOMException && error.name === "AbortError") {
    return true;
  }
  if (error instanceof Error && error.name === "TimeoutError") {
    return true;
  }
  return true;
}

function requestSignal(callerSignal: AbortSignal | null | undefined, timeoutMs: number) {
  return callerSignal ?? AbortSignal.timeout(timeoutMs);
}

/** Guest catalog fetch with timeout + short retries (cold Render wake). */
export async function fetchGuestJson<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {
  const apiRoot =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:4851";
  const onRender = isRenderHostedApi(apiRoot);
  const method = (init.method ?? "GET").toUpperCase();
  const callerSignal = init.signal;
  const allowWakeRetries =
    onRender && method === "GET" && callerSignal == null;
  const attempts = allowWakeRetries ? RETRY_DELAYS_MS.length : 1;
  const timeoutMs = onRender ? RENDER_TIMEOUT_MS : DEFAULT_TIMEOUT_MS;
  const { signal: _ignored, ...rest } = init;
  let lastError: unknown;

  for (let attempt = 0; attempt < attempts; attempt++) {
    if (RETRY_DELAYS_MS[attempt] > 0) {
      await sleep(RETRY_DELAYS_MS[attempt]);
    }
    try {
      const response = await fetch(url, {
        ...rest,
        signal: requestSignal(callerSignal, timeoutMs),
      });
      if (!response.ok) {
        const body = await response.text();
        let message = body || `Request failed (${response.status})`;
        try {
          const parsed = JSON.parse(body) as { error?: string };
          if (parsed.error) message = parsed.error;
        } catch {
          /* keep raw text */
        }
        throw new ApiError(message, response.status);
      }
      return (await response.json()) as T;
    } catch (error) {
      lastError = error;
      if (attempt + 1 >= attempts || !isWakeRetryable(error)) {
        break;
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Request failed");
}