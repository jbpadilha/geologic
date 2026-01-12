/**
 * Safely parses JSON from a fetch response.
 * Returns a fallback value if parsing fails, ensuring the app doesn't crash.
 */
export async function safeConvertion<T>(response: Response, fallback: T): Promise<T> {
  try {
    const text = await response.text();
    return text ? JSON.parse(text) : fallback;
  } catch (error) {
    console.warn(`Failed to parse ${response.url}`, error);
    return fallback;
  }
}