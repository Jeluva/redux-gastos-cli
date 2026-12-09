# redux-gastos-cli

CLI para llevar gastos personales desde la terminal. El estado (lista de gastos) lo maneja un store de
**Redux Toolkit** (slice, reducers, selectores memoizados) y se guarda en un archivo JSON entre ejecuciones.

> Proyecto de práctica: lo armé para ejercitar Redux Toolkit fuera del navegador. No es una app para producción.

## Qué hace

- `agregar <monto> <categoria> [nota...]`: registra un gasto con la fecha de hoy.
- `listar [AAAA-MM]`: lista los gastos, opcionalmente de un mes.
- `resumen`: total por categoría (de mayor a menor) y total general.
- `eliminar <id>` y `limpiar`: borran un gasto o todos.

Valida que el monto sea un número mayor a 0 y que haya categoría. Las categorías se guardan en minúsculas.

## Cómo correrlo

Requiere Node.js 18 o superior.

```bash
npm install
node src/cli.js agregar 1500 comida almuerzo con el equipo
node src/cli.js agregar 300 transporte
node src/cli.js listar
node src/cli.js resumen
```

Los datos se guardan en `./gastos.json` (se puede cambiar con la variable `GASTOS_FILE`).
También se puede enlazar el comando `gastos` con `npm link`.

## Tests

```bash
npm test
```

Usan el test runner de Node (`node --test`) y cubren el store: totales, categorías, filtro por mes, borrado y validación.

## Estructura

- `src/store.js`: slice de Redux Toolkit, selectores y `crearStore`.
- `src/persistencia.js`: carga y guarda el estado en JSON.
- `src/cli.js`: parseo de comandos y salida por consola.

## Limitaciones

Un solo archivo local, sin monedas ni edición de gastos, sin manejo de concurrencia.
