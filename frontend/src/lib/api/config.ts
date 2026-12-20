export function getApiBaseUrl(): string {
  const apiBaseUrl = import.meta.env.API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error("API_BASE_URL is not configured.");
  }

  return apiBaseUrl;
}

export function getContactEndpoint(): string {
  return import.meta.env.PUBLIC_CONTACT_ENDPOINT ?? "";
}
