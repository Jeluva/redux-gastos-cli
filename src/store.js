import { configureStore, createSlice, createSelector } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'gastos',
  initialState: { items: [], nextId: 1 },
  reducers: {
    agregar: {
      reducer(state, { payload }) {
        state.items.push({ id: state.nextId++, ...payload });
      },
      prepare({ monto, categoria, nota = '', fecha }) {
        const n = Number(monto);
        if (!Number.isFinite(n) || n <= 0) throw new Error('El monto debe ser un numero mayor a 0');
        if (!categoria) throw new Error('Falta la categoria');
        return {
          payload: {
            monto: n,
            categoria: String(categoria).toLowerCase(),
            nota,
            fecha: fecha ?? new Date().toISOString().slice(0, 10),
          },
        };
      },
    },
    eliminar(state, { payload: id }) {
      state.items = state.items.filter((g) => g.id !== id);
    },
    limpiar(state) {
      state.items = [];
    },
  },
});

export const { agregar, eliminar, limpiar } = slice.actions;

export const selectItems = (s) => s.items;
export const selectTotal = createSelector(selectItems, (items) => items.reduce((a, g) => a + g.monto, 0));
export const selectPorCategoria = createSelector(selectItems, (items) => {
  const out = {};
  for (const g of items) out[g.categoria] = (out[g.categoria] ?? 0) + g.monto;
  return out;
});
export const selectDelMes = (mes) =>
  createSelector(selectItems, (items) => items.filter((g) => g.fecha.startsWith(mes)));

export function crearStore(preloadedState) {
  return configureStore({ reducer: slice.reducer, preloadedState });
}
