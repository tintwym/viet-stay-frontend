import { ApiError } from "@/lib/api-error";

const DEFAULT_TIMEOUT_MS = 12_000;
const RETRY_DELAYS_MS = [0, 700, 1_400];

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function isRenderHostedApi(apiUrl: string) {
  return apiUrl.includes("onrender.com");
}

/** Guest catalog fetch with timeout + short retries (cold Render wake). */
export async function fetchGuestJson<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {
  const apiRoot =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:4851";
  const onRender = isRenderHostedApi(apiRoot);
  const attempts = onRender ? RETRY_DELAYS_MS.length : 1;
  let lastError: unknown;

  for (let attempt = 0; attempt < attempts; attempt++) {
    if (RETRY_DELAYS_MS[attempt] > 0) {
      await sleep(RETRY_DELAYS_MS[attempt]);
    }
    try {
      const response = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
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
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Request failed");
}