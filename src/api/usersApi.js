const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal });
  if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
  return await response.json();
}

export async function getUsers(signal) {
  const data = await request('/users', signal);
  if (!Array.isArray(data)) throw new Error('Invalid contact list received.');
  return data;
}

export async function getUser(id, signal) {
  if (!Number.isInteger(id) || id < 1) throw new Error('Invalid contact ID.');
  const data = await request(`/users/${id}`, signal);
  if (!data || data.id !== id) throw new Error('Contact not found.');
  return data;
}
