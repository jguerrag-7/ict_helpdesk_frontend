# J&G Mesa de Ayuda TI · Frontend

## Requisitos

- Node.js 24
- Backend `ict_helpdesk_backend` en ejecución en `http://localhost:8000`

## Instalación

```bash
git clone <url-del-repositorio> ict_helpdesk_frontend
cd ict_helpdesk_frontend
cp .env.example .env.local
npm install
```

## Desarrollo

```bash
npm run dev
```

Abrir `http://localhost:3000`.

## Origen de las categorías

`CATEGORIES_ADAPTER` en `.env.local` elige el adaptador del puerto de categorías. Hay que reiniciar el cliente después de cambiarlo.

| Valor | Origen |
|---|---|
| `http` (por defecto) | API de Django |
| `memory` | Datos ficticios del propio cliente; los cambios se pierden al reiniciarlo |

El inicio de sesión y las cuentas usan siempre la API de Django.

## Verificación

```bash
npm run lint
npx tsc --noEmit
```

## Producción

```bash
npm run build
npm run start
```

## Rutas

| Ruta |
|---|
| /login |
| /dashboard |
| /categories |
| /categories/new |
| /categories/{id}/edit |
| /users |
| /users/new |
| /users/{id}/edit |
| /account/password |
