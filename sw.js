// Removes offline use from a browser that had it. When features.json has it off, this goes online in place of the
// feature's own sw.js. Browsers check that address for updates, so this one takes over, deletes the saved pages, and then
// removes itself.

'use strict';

addEventListener('install', () => skipWaiting());
addEventListener('activate', event => event.waitUntil(remove()));

// Other sites can share this address, so it only deletes what starts with this one's.
async function remove() {
    const names = await caches.keys();
    const ours = names.filter(name => name.startsWith(registration.scope));
    await Promise.all(ours.map(name => caches.delete(name)));
    await registration.unregister();
}
