const fs = require('fs').promises;
const path = require('path');
const file = path.join(__dirname, 'reservas.json');

async function read() {
  try {
    const data = await fs.readFile(file, 'utf8');
    return JSON.parse(data);
  } catch {
    return { reservas: [] };
  }
}

async function write(data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2));
}

module.exports = { read, write };
