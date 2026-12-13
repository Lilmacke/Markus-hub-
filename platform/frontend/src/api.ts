const API = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1";
export async function getHealth(): Promise<{status:string;database:string}> {
  const response = await fetch(`${API}/health`);
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.json();
}
