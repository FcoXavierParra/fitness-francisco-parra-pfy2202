# Mi plan de entrenamiento · Calidad de código en componentes frontend

| | |
|---|---|
| **Alumno** | Francisco Parra |
| **Asignatura** | Desarrollo Frontend II (PFY2202) |
| **Actividad** | Semana 8: "Desarrollando componentes frontend con calidad en el código" (sumativa) |
| **Aplicación** | Seguimiento de entrenamientos: listado por REST (título, duración y categoría) y ficha con ejercicios y calorías por GraphQL, ambos simulados con MSW |
| **Linting** | ESLint 9 (configuración plana en [eslint.config.js](eslint.config.js)) |
| **Pruebas unitarias e integración** | Jest 30, React Testing Library 16, user-event 14, MSW 2 (`msw/node`) |
| **Pruebas E2E** | Cypress 16 |

## Resultados

### Linting (`npm run lint`)

Sin errores ni advertencias.

### Jest y React Testing Library (`npm test`)

103 pruebas en 18 archivos, todas aprobadas. Cobertura medida sobre todo el código de la aplicación:

| Métrica | Exigido (S8) | Obtenido |
|---|---|---|
| Sentencias (Stmts) | ≥ 70 % (≥ 90 % para el nivel máximo de la pauta) | **98,67 %** (297 / 301) |
| Funciones (Funcs) | ≥ 70 % (≥ 90 % para el nivel máximo de la pauta) | **96 %** (96 / 100) |
| Líneas (Lines) | ≥ 70 % (≥ 90 % para el nivel máximo de la pauta) | **98,81 %** (251 / 254) |

El umbral de 90 % está en [jest.config.cjs](jest.config.cjs): si una métrica baja, `npm test` falla.

**Evidencia de cobertura** (salida original de Jest, sin editar):
- Salida de `npm test`: [docs/evidencias/cobertura/salida-npm-test.txt](docs/evidencias/cobertura/salida-npm-test.txt)
- Informe HTML: [docs/evidencias/cobertura/informe/index.html](docs/evidencias/cobertura/informe/index.html)
- Versión publicada en el sitio: [cobertura](https://fcoxavierparra.github.io/fitness-francisco-parra-pfy2202/cobertura/index.html)

La evidencia se generó con `npm test` sobre el código de este repositorio. Si cambian las pruebas, regenerarla con `npm test > docs/evidencias/cobertura/salida-npm-test.txt` y copiar `coverage/` a `docs/evidencias/cobertura/informe/`.

### Cypress (`npm run e2e`)

5 pruebas E2E, todas aprobadas. Cada una simula acciones de un visitante en la aplicación real:

| # | Archivo | Flujo | Evidencia |
|---|---|---|---|
| E2E-1 | [01-listado-y-filtro-categoria.cy.js](cypress/e2e/01-listado-y-filtro-categoria.cy.js) | Explorar entrenamientos y filtrar por fuerza | [captura](docs/evidencias/e2e/01-listado-filtrado-fuerza.png) |
| E2E-2 | [02-detalle-ejercicios-y-calorias.cy.js](cypress/e2e/02-detalle-ejercicios-y-calorias.cy.js) | Abrir Tren superior básico y ver ejercicios y calorías | [captura](docs/evidencias/e2e/02-detalle-tren-superior.png) |
| E2E-3 | [03-error-servidor-y-reintento.cy.js](cypress/e2e/03-error-servidor-y-reintento.cy.js) | Ver el aviso de error del servidor y recuperarse con un solo "Reintentar" | [antes](docs/evidencias/e2e/03a-error-servidor.png) · [después](docs/evidencias/e2e/03b-recuperado-tras-reintentar.png) |
| E2E-4 | [04-entrenamiento-inexistente.cy.js](cypress/e2e/04-entrenamiento-inexistente.cy.js) | Entrar a un entrenamiento que no existe y volver al listado | [captura](docs/evidencias/e2e/04a-entrenamiento-inexistente.png) |
| E2E-5 | [05-carga-lenta-del-listado.cy.js](cypress/e2e/05-carga-lenta-del-listado.cy.js) | Ver el estado de carga con red lenta y luego el listado | [captura](docs/evidencias/e2e/05-listado-tras-carga-lenta.png) |

E2E-3 usa el panel de pruebas de la API de la propia aplicación para cambiar el escenario del servidor simulado (de "Error del servidor" a "Normal"). No se modifica código para simular la falla.

## Cómo ejecutarlo

Requiere Node.js 24.

```bash
npm install
npm run lint      # ESLint sobre todo el proyecto
npm test          # Jest con cobertura (tabla en consola + informe en coverage/index.html)
npm run e2e       # levanta Vite en http://localhost:5173 y ejecuta las 5 pruebas E2E
npm run e2e:open  # interfaz de Cypress para ver cada prueba paso a paso
```

## Estructura

```
src/
  api/rest/          consultas REST (listado y ficha)
  api/graphql/       consulta GraphQL de ejercicios y calorías, cliente Apollo, errores
  api/               cliente REST con reintentos, caché con vigencia
  components/        tarjeta de entrenamiento, estados de carga y error, panel de pruebas
  pages/             listado (con filtro por categoría) y ficha del entrenamiento
  mocks/             datos simulados, handlers REST y GraphQL (MSW), escenarios del servidor
  test/              pruebas Jest + RTL + MSW (103 pruebas)
    api/             REST, GraphQL, caché, errores, cliente
    componentes/     tarjeta, mensajes de error, estados de carga, panel de pruebas
    hooks/           useConsulta
    integracion/     navegación completa y recuperación tras fallas
    mocks/, utils/   simulador y formato
cypress/
  e2e/               5 pruebas E2E
  support/           comandos propios (visitarConEscenario, elegirEscenario)
schema.graphql       contrato de la API GraphQL simulada
docs/evidencias/e2e/ capturas de cada flujo E2E
```

## Mantenimiento de las pruebas

Las pruebas E2E dependen de textos y etiquetas de la interfaz. Cuando se cambie la aplicación, revisar:

| Si cambia... | Actualizar |
|---|---|
| Nombres, duraciones o categorías de [datos.js](src/mocks/datos.js) | Textos esperados en `cypress/e2e/` y pruebas de `src/test/` |
| Textos de error o botones (`Reintentar`, `El servidor no está disponible`) | `03-error-servidor-y-reintento.cy.js` y `src/test/integracion/recuperacion.test.jsx` |
| Etiquetas del filtro ("Filtrar por categoría") | `01-listado-y-filtro-categoria.cy.js` |
| Un escenario del simulador (`ESCENARIOS` en [simulacion.js](src/mocks/simulacion.js)) | `elegirEscenario` en `cypress/support/comandos.js` |
| Campos de la consulta GraphQL | [schema.graphql](schema.graphql), `src/api/graphql/consultas.js` y `src/mocks/graphql.js` |

Después de cualquier cambio, ejecutar `npm run lint`, `npm test` y `npm run e2e`. Si una prueba falla por un texto que cambió, actualizar el texto; si falla por un comportamiento, revisar la aplicación.

## Hallazgos

Los hallazgos de las pruebas se registran en [docs/hallazgos.md](docs/hallazgos.md).

## Decisiones técnicas

- **Dos APIs simuladas:** la lista y la ficha básica van por REST (`/api/entrenamientos`); ejercicios y calorías van por GraphQL (`DetalleEntrenamiento`). La ficha combina ambas fuentes y un solo "Reintentar" las recupera juntas.
- **MSW en Jest:** las pruebas usan los mismos `handlers` que el sitio, ejecutados en Node con `msw/node`.
- **MSW en Cypress:** la aplicación se sirve con su Service Worker real (`public/mockServiceWorker.js`), así que las E2E recorren el mismo backend simulado que el sitio publicado.
- **Escenarios en E2E:** cada prueba fija el escenario al cargar la página (`sessionStorage`), por lo que el orden de ejecución no afecta el resultado.
- **Filtro en la URL:** la categoría viaja en `?categoria=`, así que se comparte y se conserva al volver desde una ficha.
- **ESLint 9 con configuración plana:** la configuración vive en `eslint.config.js`, que es la forma recomendada en ESLint 9. La guía de la semana muestra `eslintConfig` dentro de `package.json`, pero no es un requisito de la pauta.
- **Jest no ejecuta las E2E:** `testMatch` solo incluye `src/test/`, así que `cypress/` queda fuera de `npm test`.
- **CI:** [ci.yml](.github/workflows/ci.yml) ejecuta lint y las 5 pruebas E2E en cada push a `main` y en cada pull request; si una E2E falla, sube las capturas como artefacto. [deploy.yml](.github/workflows/deploy.yml) ejecuta `npm test`, construye el sitio y lo publica en GitHub Pages.

## Origen

Base de código copiada de [pruebas-e2e-francisco-parra-pfy2202](https://github.com/FcoXavierParra/pruebas-e2e-francisco-parra-pfy2202) (S7), sin historial de commits. La aplicación de la agencia de viajes se reemplazó por la de seguimiento de entrenamientos; la infraestructura de pruebas, caché, cliente REST y GraphQL, ESLint y el panel de pruebas se reutilizan tal cual o con ajustes de nombres.
