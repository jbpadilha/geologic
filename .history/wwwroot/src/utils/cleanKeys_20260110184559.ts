//Helper: Recursively cleans keys
export function cleanKeys(data: any): any {
  if (Array.isArray(data)) {
    return data.map(item => cleanKeys(item));
  } else if (data !== null && typeof data === 'object') {
    return Object.keys(data).reduce((acc, key) => {
      // REGEX EXPLANATION:
      // Replace anything that is NOT a letter (a-z, A-Z) or number (0-9) with nothing.
      const cleanKey = key.replace(/[^a-zA-Z0-9]/g, "");
      
      // Recurse for nested objects
      acc[cleanKey] = cleanKeys(data[key]);
      return acc;
    }, {} as any);
  }
  return data;
}