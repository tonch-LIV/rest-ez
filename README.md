# rest-ez

A browser-based API testing application built with React and Vite.
Developed across four lab phases covering component structure, state, effects, and reducer-managed request history.

## Setup

```bash
npx --yes npm@11.6.0 install
npm run dev
```

Uses npm 11.6.0 to avoid the peer-dependency resolver crash encountered with npm 10.8.2.

Open the local address printed by Vite.

## Phase 1 - Lab 26 baseline

- Owns request parameters and response data in a class component; `src/App.jsx`.
- Renders Header, Footer, Form, and Results as function components; `src/Components/`.
- Submits fixed GET parameters through a callback prop; `Form`, `App.callApi`.
- Displays formatted mock JSON; `Results`.
- Loads application and component styles from SCSS files.

## Phase 2 Progress

- Converted `App` to a function component with request and response state; `src/App.jsx`.
- Added controlled URL, method, and POST/PUT body inputs with active-method styling; `Form`.
- Manually verified submitted values and separation between edited and submitted state.
- Added request loading state and separate formatted response headers/body; `App`, `Form`, `Results`.
- Added behavior tests and a CI workflow; `src/App.test.jsx`, `.github/workflows/ci.yml`.
- First GitHub Actions ran and passed.

## Current Limitations

- Request history is stored in memory and resets when the page reloads; `appReducer`.

## Phase 3 Progress

- Sends submitted requests through an effect with cancellation cleanup; `App`.
- Validates URL protocols and JSON request bodies before sending; `App.submitRequest`.
- Displays response status, accessible headers, complete body, and errors; `Results`.
- Manually verified live GET requests, repeated submissions, and invalid JSON handling.
- Added an expandable JSON viewer and MSW request tests; `Results`, `src/__tests__/App.test.jsx`, `src/test/server.js`.
- GitHub Actions passed installation, lint, all eight tests, and build; `.github/workflows/ci.yml`.

## Phase 4 Progress

- Replaced application and form state setters with reducer actions; `src/reducers/appReducer.js`, `App`, `Form`.
- Records API attempts and restores saved request summaries, responses, and errors without fetching again; `appReducer`, `App`, `History`.
- Added a responsive workspace, history sidebar, clearer controls, and contained JSON scrolling; `App`, component SCSS files.
- Pending: phase 4 GitHub Actions verification.

## Verification

Manually verified entered request values, active-method selection, conditional POST/PUT body input, loading status, disabled controls during requests, and separately formatted response headers/body.

```bash
npm run lint
npm run test:run
npm run build
```

**`Phase 2:`**  
GitHub Actions passed dependency installation, ESLint, all five tests, and the production build; `.github/workflows/ci.yml`.
Deployment is not configured.  
Local ESLint, all five behavior tests, and the production build passed; `npm run lint`, `npm run test:run`, `npm run build`.

**`Phase 3:`**  
Phase 3 browser verification passed.  
Local ESLint, all eight integration tests, and the production build passed; `npm run lint`, `npm run test:run`, `npm run build`. GitHub Actions passed the same checks.

**`Phase 4 — history and styling:`**

Local ESLint, all eleven integration tests, and the production build passed after the history and styling changes; `npm run lint`, `npm run test:run`, `npm run build`.

Manually verified successful responses, contained JSON scrolling, history selection, responsive layout, and visible keyboard focus.

Deployment is not required for this lab.

## UML

```mermaid
flowchart TD
    Main["main.jsx"] --> App["App<br/>useReducer state"]
    App --> Header["Header"]
    App --> Footer["Footer"]
    App -->|"dispatch action"| Reducer["appReducer"]
    Reducer -->|"next state"| App
    App -->|"submission callback and loading"| Form["Form<br/>draft input reducer"]
    Form -->|"submitted values"| App
    App -->|"requestParams changes"| Effect["useEffect"]
    Effect -->|"fetch"| API["Remote API"]
    API -->|"status, headers, body"| Effect
    Effect -->|"completed or failed action"| Reducer
    App -->|"history, selected ID, loading"| History["History"]
    History -->|"selected entry ID"| App
    App -->|"displayedRequest"| Summary["Request summary"]
    App -->|"data, loading, error"| Results["Results"]
```

## Pull Requests

- [Phase 1 | Lab 26: Component refactor](https://github.com/tonch-LIV/rest-ez/pull/1)
- [Phase 2 | Lab 27: useState implementation & refactor](https://github.com/tonch-LIV/rest-ez/pull/2)
- [Phase 3 | Lab 28: useEffect and live API requests](https://github.com/tonch-LIV/rest-ez/pull/3)
- [Phase 4 | Lab 29: useReducer and styling](https://github.com/tonch-LIV/rest-ez/pull/4)

## Changelog

- Established the course starter and installed lab dependencies; `src/`, `package.json`.
- Converted child components to functions and separated component styles while preserving mock submission; `src/Components/`, `src/App.scss`.
- Documented application behavior, setup, and current limitations; `README.md`, `src/App.jsx`.
- Added hook-based request state and controlled form inputs; `App`, `Form`.
- Added simulated request loading and separate response headers/body; `App`, `Form`, `Results`.
- Added request-flow tests and automated lint/test/build checks; `src/App.test.jsx`, `.github/workflows/ci.yml`.
- Selected npm 11.6.0 for dependency installation locally and in CI; `README.md`, `.github/workflows/ci.yml`.
- Added effect-driven live requests, cancellation, validation, and error output; `App`, `Form`, `Results`.
- Added color-coded response trees and MSW integration tests; `Results`, `src/__tests__/App.test.jsx`, `src/test/`.
- Centralized request lifecycle updates and form input changes with reducers while preserving existing behavior; `src/reducers/appReducer.js`, `App`, `Form`.
- Added request history, cached response selection, and MSW coverage for repeated calls and saved errors; `appReducer`, `History`, `src/__tests__/App.test.jsx`.
- Refined application layout, typography, controls, and response readability for desktop and smaller screens; `App`, `History`, component SCSS files.
