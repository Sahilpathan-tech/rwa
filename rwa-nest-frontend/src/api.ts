export interface Asset {
  id?: number;
  name: string;
  location: string;
  assetType: string;
  area: number;
  age: number;
}


const BASE_URL = 'http://localhost:3000';
const ASSETS_URL = `${BASE_URL}/assets`;

async function http<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    headers: {
      'Content-Type': 'application/json',
      ...(init && init.headers ? init.headers : {}),
    },
    ...init,
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`${response.status} ${response.statusText}${text ? `: ${text}` : ''}`);
  }
  if (response.status === 204) return undefined as unknown as T;
  return response.json() as Promise<T>;
}

export const assetsApi = {
  list(): Promise<Asset[]> {
    return http<Asset[]>(ASSETS_URL);
  },
  create(data: Omit<Asset, 'id'>): Promise<Asset> {
    return http<Asset>(ASSETS_URL, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update(id: number, data: Partial<Omit<Asset, 'id'>>): Promise<Asset> {
    return http<Asset>(`${ASSETS_URL}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },
  delete(id: number): Promise<void> {
    return http<void>(`${ASSETS_URL}/${id}`, {
      method: 'DELETE',
    });
  },
};


