# Guía para Usar React Router DOM v5 en Proyectos Legacy con TypeScript y React 18

Esta guía está pensada para cursos o proyectos antiguos que usan React Router DOM versión 5 (la última es 5.3.4). El error principal como `'Router' cannot be used as a JSX component` (falta refs) ocurre por incompatibilidad de tipos entre React 18 y React Router v5.

**Importante:** En runtime, v5 funciona bien con React 18 (si usas v5.3.4+ y evitas StrictMode en algunos casos). El problema es solo de TypeScript types.

---

## Soluciones Recomendadas (elige una)

### Opción 1: La más simple y recomendada (mantén React 18)

Usa los tipos de React 17 (compatibles con v5) mientras mantienes React 18 en runtime.

```bash
npm install --save-dev @types/react@^17.0.0 @types/react-dom@^17.0.0
# o con yarn
yarn add --dev @types/react@^17.0.0 @types/react-dom@^17.0.0
```

- No cambias código.
- El error de refs desaparece.
- Sigues el curso al 100%.

### Opción 2: Downgrade a React 17 (más "pura" para legacy)

Si prefieres alinear todo con lo que usaba v5 originalmente:

```bash
npm install react@17.0.2 react-dom@17.0.2
npm install --save-dev @types/react@17 @types/react-dom@17
```

- Obligatorio importar React en cada archivo `.tsx`: `import React from 'react';`
- Usa JSX clásico (`"jsx": "react"` en tsconfig).

### Opción 3: Ignorar chequeo de tipos en librerías

Agrega a `tsconfig.json`:

```json
{
  "compilerOptions": {
    "skipLibCheck": true
  }
}
```

- Rápido, pero pierdes chequeo de tipos en todas las dependencias externas.

---

## Instalaciones Adicionales Necesarias para v5

React Router DOM v5 no incluye tipos built-in, instala manualmente:

```bash
npm install react-router-dom@^5.3.4
npm install --save-dev @types/react-router-dom@^5.3.3
```

---

## Configuración Recomendada de tsconfig.json

```json
{
  "compilerOptions": {
    "target": "es6",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "types": ["node"]
  },
  "include": ["src"]
}
```

- Si usas React 17, cambia `"jsx": "react-jsx"` → `"jsx": "react"`.
- El `"types": ["node"]` resuelve errores como `Cannot find type definition file for 'minimatch'` (común en CRA legacy).

---

## Error Común: Cannot find type definition file for 'minimatch'

- Aparece en proyectos Create React App antiguos con TypeScript.
- Solución:
  - Agrega `"types": ["node"]` en `compilerOptions`.
  - Reinstala `node_modules` y reinicia el TS server en VS Code (Ctrl+Shift+P → "TypeScript: Restart TS Server").

---

## Pasos Finales para Limpiar y Probar

1. Instala las versiones recomendadas.
2. Borra cache si es necesario:

```bash
rm -rf node_modules
npm cache clean --force  # o yarn cache clean
yarn install
```

1. Reinicia el servidor de desarrollo.
2. En VS Code: Ctrl+Shift+P → "TypeScript: Restart TS Server".

---

## Conclusión

- Mejor para cursos legacy: **Opción 1** (tipos de React 17 + React 18).
- Tu código original con `<Router>`, `<Switch>`, `<Route>` y `exact` funcionará sin cambios.
- Evitas migrar a v6 y sigues el curso exactamente.

¡Con esto tu proyecto v5 debería compilar sin errores! Si sigues viendo problemas, comparte tus versiones exactas de `react`, `react-dom`, `react-router-dom` y `@types/*`. 🚀
