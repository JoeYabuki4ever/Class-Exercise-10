const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
// Import the actual ES module source without installing mobile dependencies.
function load(file) {
  return import('data:text/javascript;base64,' + readFileSync(path.join(__dirname, '..', file)).toString('base64'));
}
let api, links, filters;
const originalFetch = global.fetch;
before(async () => {
  api = await load('src/api/usersApi.js');
  links = await load('src/utils/contactLinks.js');
  filters = await load('src/utils/filterContacts.js');
});
after(() => { global.fetch = originalFetch; });
const fixture = { id: 3, name: 'Test Contact', address: { geo: {lat:'1',lng:'2'} }, company: {name:'Test Company'} };
test('getUsers fetches collection and returns JSON', async () => {
  const controller = new AbortController();
  global.fetch = async (url, options) => {
    assert.equal(url, 'https://jsonplaceholder.typicode.com/users');
    assert.equal(options.signal, controller.signal);
    return {ok:true, json:async()=>[fixture]};
  };
  assert.deepEqual(await api.getUsers(controller.signal), [fixture]);
});
test('getUser fetches selected ID separately and keeps nested data', async () => {
  global.fetch = async url => {
    assert.equal(url, 'https://jsonplaceholder.typicode.com/users/3');
    return {ok:true, json:async()=>fixture};
  };
  assert.deepEqual(await api.getUser(3), fixture);
});
test('HTTP failures surface status code', async () => {
  global.fetch = async () => ({ok:false,status:503});
  await assert.rejects(api.getUsers(), /HTTP error: 503/);
});
test('network errors propagate to screen handling', async () => {
  global.fetch = async () => {throw new Error('Network request failed');};
  await assert.rejects(api.getUsers(), /Network request failed/);
});
test('invalid collection payload rejected', async () => {
  global.fetch = async () => ({ok:true,json:async()=>({})});
  await assert.rejects(api.getUsers(), /Invalid contact list/);
});
test('invalid ID rejected without fetching', async () => {
  global.fetch = async () => {throw new Error('unexpected fetch');};
  await assert.rejects(api.getUser(-1), /Invalid contact ID/);
});
test('mismatched user ID rejected', async () => {
  global.fetch = async () => ({ok:true,json:async()=>({id:7})});
  await assert.rejects(api.getUser(3), /Contact not found/);
});
test('phone links remove separators and extension', () => {
  assert.equal(links.phoneUrl('1-770-736-8031 x56442'), 'tel:17707368031');
  assert.equal(links.phoneUrl('+1 (416) 555-0123'), 'tel:+14165550123');
  assert.throws(()=>links.phoneUrl(''), /No valid/);
});
test('email and website links', () => {
  assert.equal(links.emailUrl('test@example.com'), 'mailto:test@example.com');
  assert.equal(links.websiteUrl('hildegard.org'), 'https://hildegard.org');
  assert.throws(()=>links.websiteUrl('javascript:alert(1)'));
});
test('map coordinates validate and format', () => {
  assert.equal(links.mapUrl('-37.3159','81.1496'), 'geo:-37.3159,81.1496?q=-37.3159,81.1496');
  assert.throws(()=>links.mapUrl('91','0'));
  assert.throws(()=>links.mapUrl(null,'0'));
});
test('case-insensitive search, empty query, unmatched query', () => {
  const users = [fixture,{id:4,name:'Another Person'}];
  assert.deepEqual(filters.filterContacts(users,' TEST '),[fixture]);
  assert.deepEqual(filters.filterContacts(users,''),users);
  assert.deepEqual(filters.filterContacts(users,'unknown'),[]);
});
