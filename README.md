# web-payment-demo

Ejemplo de repo consumidor (Vite + React) que usa `PaymentFormWeb` desde el submodule `shared-payment-platform`.

> **Demo técnica** — parte de [github.com/STK-CoE-Touchpoints](https://github.com/STK-CoE-Touchpoints). La lógica de pagos es simulada.

## Estructura

```text
web-payment-demo/
├── external/
│   └── shared-payment-platform/   # Git Submodule
├── src/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 1) Agregar el submodule

Desde la raiz de `web-payment-demo`:

```bash
git submodule add https://github.com/STK-CoE-Touchpoints/shared-payment-platform.git external/shared-payment-platform
git submodule update --init --recursive
```

Si ya clonaste el repo consumidor sin submodules:

```bash
git submodule update --init --recursive
```

## 2) Instalar dependencias y correr

```bash
npm install
npm run dev
```

## 3) Import del componente desde la libreria interna

En [src/App.tsx](src/App.tsx#L1):

```tsx
import { PaymentFormWeb } from '@shared-payment-platform/payment-ui-web';
```

Ese alias apunta a codigo TypeScript dentro de:

- `external/shared-payment-platform/libs/payment-ui-web/src/index.ts`
- `external/shared-payment-platform/libs/payment-sdk/src/index.ts`

## 4) Configuracion necesaria para resolver imports

### TypeScript paths

En [tsconfig.json](tsconfig.json#L16), se configuran:

- `@shared-payment-platform/payment-ui-web`
- `@shared-payment-platform/payment-sdk`

### Vite aliases

En [vite.config.ts](vite.config.ts#L7), se configura `resolve.alias` para los mismos paths.

Esto es necesario porque `PaymentFormWeb` internamente importa el SDK por alias.

## 5) Pantalla simple de pago

La pantalla vive en [src/App.tsx](src/App.tsx#L3) y renderiza:

- Titulo de demo
- Componente `PaymentFormWeb`
- Callbacks `onSuccess` y `onError`

## 6) Actualizar el submodule

Para traer cambios nuevos del repo compartido:

```bash
git submodule update --remote external/shared-payment-platform
git add external/shared-payment-platform
git commit -m "chore: update shared-payment-platform submodule"
```

## Problemas comunes y soluciones

### 1. Error TS2307 (Cannot find module ...)

Causa: falta alias en `tsconfig.json` o ruta incorrecta.

Solucion:
- revisa `compilerOptions.paths`
- valida que exista `external/shared-payment-platform/libs/...`

### 2. Vite no resuelve imports del submodule

Causa: falta alias en `vite.config.ts`.

Solucion:
- agrega `resolve.alias` para `payment-ui-web` y `payment-sdk`

### 3. Vite bloquea archivos fuera de la raiz esperada

Causa: politicas de `server.fs`.

Solucion:
- agrega `server.fs.allow` apuntando a `external/shared-payment-platform`

### 4. Errores de transpilacion por TypeScript externo

Causa: el consumidor compila TS del submodule directamente.

Solucion:
- mantener versiones de TypeScript compatibles
- evitar features de TS no soportadas por tu toolchain
- actualizar Vite/TS en el repo consumidor si es necesario

### 5. Mismatch de versiones de React

Causa: el consumidor usa React incompatible con el componente compartido.

Solucion:
- usar React 18+ en el consumidor
- alinear `react` y `react-dom` con el repo compartido
