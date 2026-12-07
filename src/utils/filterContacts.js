export function filterContacts(users, query) {
  const term = query.trim().toLowerCase();
  return users.filter(user => String(user.name ?? '').toLowerCase().includes(term));
}
