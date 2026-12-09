import fs from 'node:fs';

export function cargar(ruta) {
  if (!fs.existsSync(ruta)) return undefined;
  return JSON.parse(fs.readFileSync(ruta, 'utf8'));
}

export function guardar(ruta, estado) {
  fs.writeFileSync(ruta, JSON.stringify(estado, null, 2));
}
