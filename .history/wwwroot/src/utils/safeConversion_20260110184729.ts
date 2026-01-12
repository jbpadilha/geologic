import { cleanKeys } from "./cleanKeys";

/**
 * Safely parses JSON from a fetch response.
 * Returns a fallback value if parsing fails, ensuring the app doesn't crash.
 */
export async function safeConversion<T>(response: Response, fallback: T): Promise<T> {
  try {
    // Parse the JSON
    const data = await response.json();
    
    // Clean the Dirty Keys
    const cleanData = cleanKeys(data);
    
    return cleanData as T;
  } catch (error) {
    console.warn(`safeConversion: Failed to parse ${response.url}`, error);
    return fallback;
  }
}