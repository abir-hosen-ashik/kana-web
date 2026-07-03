const MOCK_LATENCY_MS = 350;

export function mockResolve<T>(data: T, latencyMs: number = MOCK_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), latencyMs);
  });
}
