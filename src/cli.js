#!/usr/bin/env node
import { crearStore, agregar, eliminar, limpiar, selectItems, selectTotal, selectPorCategoria, selectDelMes } from './store.js';
import { cargar, guardar } from './persistencia.js';

const ARCHIVO = process.env.GASTOS_FILE ?? 'gastos.json';
const fmt = (n) => `$${n.toFixed(2)}`;
const AYUDA = `Uso:
  gastos agregar <monto> <categoria> [nota...]   Registra un gasto
  gastos listar [AAAA-MM]                        Lista gastos (opcional: de un mes)
  gastos resumen                                 Total y total por categoria
  gastos eliminar <id>                           Borra un gasto
  gastos limpiar                                 Borra todo
Variable GASTOS_FILE para elegir el archivo (default ./gastos.json).`;

const [cmd, ...args] = process.argv.slice(2);

try {
  const store = crearStore(cargar(ARCHIVO));
  switch (cmd) {
    case 'agregar': {
      const [monto, categoria, ...nota] = args;
      store.dispatch(agregar({ monto, categoria, nota: nota.join(' ') }));
      const items = selectItems(store.getState());
      console.log(`Gasto #${items.at(-1).id} registrado.`);
      break;
    }
    case 'listar': {
      const items = args[0] ? selectDelMes(args[0])(store.getState()) : selectItems(store.getState());
      if (!items.length) console.log('Sin gastos.');
      for (const g of items) {
        console.log(`#${g.id}  ${g.fecha}  ${g.categoria.padEnd(12)} ${fmt(g.monto).padStart(10)}  ${g.nota}`);
      }
      break;
    }
    case 'resumen': {
      const s = store.getState();
      const filas = Object.entries(selectPorCategoria(s)).sort((a, b) => b[1] - a[1]);
      for (const [c, m] of filas) console.log(`${c.padEnd(12)} ${fmt(m).padStart(10)}`);
      console.log(`${'TOTAL'.padEnd(12)} ${fmt(selectTotal(s)).padStart(10)}`);
      break;
    }
    case 'eliminar': {
      const id = Number(args[0]);
      if (!selectItems(store.getState()).some((g) => g.id === id)) throw new Error(`No existe el gasto #${args[0]}`);
      store.dispatch(eliminar(id));
      console.log(`Gasto #${id} eliminado.`);
      break;
    }
    case 'limpiar':
      store.dispatch(limpiar());
      console.log('Todo borrado.');
      break;
    default:
      console.log(AYUDA);
      process.exit(cmd ? 1 : 0);
  }
  guardar(ARCHIVO, store.getState());
} catch (e) {
  console.error(`Error: ${e.message}`);
  process.exit(1);
}
