const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'lists.json');

function loadAll() {
  if (!fs.existsSync(DATA_FILE)) return {};
  const raw = fs.readFileSync(DATA_FILE, 'utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function saveAll(data) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function getList(guildId) {
  const all = loadAll();
  if (!all[guildId]) {
    all[guildId] = { nextId: 1, items: [] };
    saveAll(all);
  }
  return all[guildId];
}

function addItem(guildId, name) {
  const all = loadAll();
  const guild = all[guildId] || { nextId: 1, items: [] };
  const item = { id: guild.nextId, name };
  guild.nextId += 1;
  guild.items.push(item);
  all[guildId] = guild;
  saveAll(all);
  return guild;
}

function removeItem(guildId, itemId) {
  const all = loadAll();
  const guild = all[guildId] || { nextId: 1, items: [] };
  guild.items = guild.items.filter((i) => i.id !== itemId);
  all[guildId] = guild;
  saveAll(all);
  return guild;
}

module.exports = { getList, addItem, removeItem };
