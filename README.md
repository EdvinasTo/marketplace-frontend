# Marketplace frontend

React single-page app for the Eneba-style digital marketplace. It includes account registration and login, product browsing and search, promotions, a local-storage cart, simulated checkout, and order history/details.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (required by the versions in `package-lock.json`)
- npm
- The marketplace backend running locally or at another reachable URL

## Run locally

From this directory:

```sh
npm ci
cp .env.example .env
```

Set `API_BASE_URL` in `.env` to the backend API base URL. For a local backend using the default setup, use:

```dotenv
API_BASE_URL=http://localhost:8080/api/v1
```

Then start Vite:

```sh
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`). The backend's `FRONTEND_URL` must match this origin so its CORS policy allows browser requests.

Windows PowerShell equivalent for copying the example env file:

```powershell
Copy-Item .env.example .env
```

## Environment variables

| Variable       | Required | Description                                        | Where to get it                                                                                  |
| -------------- | -------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `API_BASE_URL` | Yes      | Base URL for the backend API, including `/api/v1`. | Use the backend URL from your deployment. For local development, `http://localhost:8080/api/v1`. |

`VITE_` variables are embedded into the browser build; do not put secrets in them.

## Useful commands

```sh
npm run dev      # start the development server
npm run build    # type-check and create the production bundle in dist/
npm run lint     # run ESLint
npm run preview  # serve the built bundle locally (run build first)
```

## Structure

- `src/pages/` contains routed pages such as home, store, product, promotion, cart, authentication, and orders.
- `src/components/` contains reusable interface elements. Components generally keep their TSX, constants, logic, and SCSS module together.
- `src/service/` contains Axios API calls and auth/session handling.
- `src/utils/` contains shared helpers, including price formatting.
- `src/router.tsx` defines routes; signed-in routes restore/check the current user before rendering.
- `src/index.css` defines global colors and base styles.

## Technologies

React 19, TypeScript, Vite, React Router, Axios, Material UI, SCSS modules, React Hook Form, and Zod.

The cart and access token are stored in browser local storage. Product catalog, promotions, authentication, checkout, and order data come from the backend API.
