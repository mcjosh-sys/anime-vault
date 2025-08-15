export async function makeRequest<T = any>(
  url: string,
  retries = 1,
  options?: RequestInit & { timeout?: number }
): Promise<{ controller: AbortController; data: T }> {
  const controller = new AbortController();
  const timeout = options?.timeout;

  if (timeout) {
    setTimeout(() => controller.abort(), timeout);
  }

  const { timeout: _, ...fetchOptions } = options ?? {};

  const requestOptions: RequestInit = {
    ...fetchOptions,
    signal: controller.signal,
  };

  const attemptRequest = async (retryCount: number): Promise<T> => {
    try {
      const res = await fetch(url, requestOptions);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return await res.json();
    } catch (error: any) {
      if (error.name !== "AbortError" && retryCount > 0) {
        console.warn(`Retrying request... (${retryCount} retries left)`);
        return attemptRequest(retryCount - 1);
      }

      throw error instanceof Error ? error : new Error("Unknown error");
    }
  };

  const data = await attemptRequest(retries);
  return { controller, data };
}
