const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const fetchApi = async (endpoint, options = {}) => {
  console.log(`[API Fetch] Fetching endpoint: ${endpoint} from ${API_BASE_URL}`);

  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer mock-token-123',
      ...options.headers
    };

    const response = await fetch(url, {
      ...options,
      headers
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API returned status ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error querying API for: ${endpoint}`, error);
    throw error;
  }
};

