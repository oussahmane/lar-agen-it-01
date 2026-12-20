import { getApiBaseUrl } from "./config";

export async function fetchLaravelServices(locale = "fr"): Promise<Response> {
  return fetch(`${getApiBaseUrl()}/services?locale=${locale}`);
}

export function readServicesPayload(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === "object" && "data" in payload) {
    const data = (payload as { data?: unknown }).data;
    return Array.isArray(data) ? data : [];
  }
  return [];
}
