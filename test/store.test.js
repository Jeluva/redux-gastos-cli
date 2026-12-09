import test from 'node:test';
import assert from 'node:assert/strict';
import { crearStore, agregar, eliminar, selectTotal, selectPorCategoria, selectDelMes } from '../src/store.js';

const base = () => {
  const s = crearStore();
  s.dispatch(agregar({ monto: 100, categoria: 'Comida', fecha: '2026-11-02' }));
  s.dispatch(agregar({ monto: '50.5', categoria: 'comida', fecha: '2026-12-01' }));
  s.dispatch(agregar({ monto: 20, categoria: 'transporte', fecha: '2026-12-03' }));
  return s;
};

test('total y categorias', () => {
  const s = base().getState();
  assert.equal(selectTotal(s), 170.5);
  assert.deepEqual(selectPorCategoria(s), { comida: 150.5, transporte: 20 });
});

test('filtra por mes y elimina', () => {
  const st = base();
  assert.equal(selectDelMes('2026-12')(st.getState()).length, 2);
  st.dispatch(eliminar(1));
  assert.equal(st.getState().items.length, 2);
});

test('valida monto', () => {
  assert.throws(() => crearStore().dispatch(agregar({ monto: -3, categoria: 'x' })));
});
