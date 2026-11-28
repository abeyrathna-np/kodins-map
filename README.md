# kodins-map

A generic GIS mapping framework for React. Add one component to an application page, give it a configuration, and it renders a complete map application â€” sidebar, map, layer panel, basemap selector and controls. Extensions are installed separately as plugins and loaded at runtime, without rebuilding the application.

> **Status:** early development (Sprint 1 â€” Foundation & First Map). Not ready for use yet.

## How an application uses it

```tsx
import { MapApp } from '@kodins/map';
import '@kodins/map/style.css';
import config from './billboard-config.json';

export default function App() {
  return <MapApp config={config} />;
}
```

The configuration describes base maps, layers (GeoJSON, WMS, XYZ and more), SLD styles, sidebar fields and enabled plugins. A billboard finder, a tourism map and a fibre-network viewer are the same framework with different configuration, data and plugins.

## Tech stack

- React + TypeScript
- OpenLayers (encapsulated â€” applications never use OpenLayers directly)
- Vite (build and demo app)
- Vitest + React Testing Library, Playwright (tests)

## Requirements

- **Node.js 24** (see `.nvmrc`). The package supports Node 22.12 or newer for consuming applications.
- **npm** (comes with Node)

**Windows setup:** install Node with [fnm](https://github.com/Schniz/fnm) so the version in `.nvmrc` is picked up automatically:

```powershell
winget install Schniz.fnm
fnm install 24
# add to your PowerShell profile ($PROFILE):
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
```

If PowerShell reports that running scripts is disabled (npm and your profile need scripts), run once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Getting started

```bash
git clone https://github.com/abeyrathna-np/kodins-map.git
cd kodins-map
npm install
```

## Scripts

Scripts are added as the tooling is set up. Planned names:

| Script | Purpose | Added in |
|---|---|---|
| `npm run dev` | Run the demo app with dummy JSON | S02.1-T05 |
| `npm run build` | Build the library package | S01.2-T02 |
| `npm run typecheck` | TypeScript type checking | S01.2-T01 |
| `npm run lint` | ESLint | S01.3-T01 |
| `npm run format` | Prettier | S01.3-T02 |
| `npm test` | Unit and component tests (Vitest) | S01.3-T03 |

## Repository structure

```
src/
  index.ts       public exports
  components/    MapApp, MapView, sidebar, layer panel, dock
  core/          OpenLayers map, layer manager, factories
  config/        configuration types, validation, defaults
  data/          GeoJSON loading and validation
  styling/       SLD parsing, fallback styles
  plugins/       plugin registry, loader, extension points
  styles/        package CSS
tests/           unit and integration tests
demo/            runnable demo app (not published)
```

## Contributing

Work is tracked in OpenProject. Each task is done on its own branch and pull request:

- **Branch:** `feature/OP-<work package id>-<short-description>` â€” e.g. `feature/OP-42-readme-and-scripts`
- **Commit message:** starts with the task code â€” e.g. `S01.1-T03: add README`
- **Pull request title:** `[<task code>] <task title>` â€” e.g. `[S01.1-T03] Add initial README and project scripts`
- **Pull request description:** what changed, what is out of scope, how it was tested, and `OP#<id>` to link the work package

## Documentation

Architecture, UI requirements and component specifications are in the project wiki:
https://openproject.kodins.com/projects/generic-map-platform/wiki/project-documents

The current architecture is **Architecture v0.2 Framework Scope Changes**.

## Licence

Proprietary â€” all rights reserved (`UNLICENSED`).
