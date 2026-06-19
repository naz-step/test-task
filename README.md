# Company Employees Page

A React + TypeScript implementation of a company employees directory with a server-style data grid, modal filters, sorting, pagination, and a minimal 404 page.

## Setup

Install dependencies:

```bash
npm install
```

## Run

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

## Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Quality Checks

Run ESLint:

```bash
npm run lint
```

## Routes

- `/` - Employees page
- `/employees` - Employees page
- Any unknown route - Styled 404 page

## Implementation Notes

The employees page is built around MUI DataGrid in server mode. Pagination, sorting, and filtering state lives in React, but the actual data operations are performed by a mock backend layer before the table receives rows.

The mock backend is implemented in `src/services/employeesApi.ts` with an Axios custom adapter. This keeps the app close to a real API integration while still running fully in the browser. The adapter simulates request latency, applies filters, applies sorting, calculates the total result count, and returns only the requested page slice.

The dataset is defined in `src/mock/employees.ts` and contains 100 generated employee records. The page never gives the full dataset directly to the grid. It requests a page from the mock API, which matches the requirement that the full dataset should not be treated as table-local data.

Filters are available through a modal opened by the `Filters` button. The modal supports:

- Search across all grid columns
- Department multiselect
- Role dropdown

Applied filters are displayed above the table as compact chips. The table header includes a reset action that clears all active filters. The Role column also keeps a dropdown-style grid filter, synchronized with the same server-side filter state.

Sorting is enabled only for the requested fields:

- Role
- Department

Rows per page can be changed between:

- 10
- 20
- 30

## Project Structure

The app is split by responsibility:

- `src/App.tsx` keeps only the minimal route switch.
- `src/pages/EmployeesPage.tsx` owns the employee page state, API request parameters, and request lifecycle.
- `src/components/EmployeesTable.tsx` owns the table UI, active filter display, DataGrid configuration, and filter modal visibility.
- `src/components/FiltersDialog.tsx` contains the filter form and local draft filter state.
- `src/components/PageHeader.tsx` and `src/components/EmployeesMetrics.tsx` are presentational page sections.
- `src/services/employeesApi.ts` is the API boundary and mock backend adapter.
- `src/mock/employees.ts` contains the generated mock dataset.
- `src/types/employee.ts` contains shared domain types for employees, filters, queries, and responses.
- `src/assets/icons/AppIcons.tsx` contains custom SVG icons used by the UI.

## Data Flow

`EmployeesPage` stores the current pagination model, sort model, active filters, loaded rows, total row count, options for filter controls, loading state, and error state.

When the user changes pagination, sorting, the grid Role filter, or modal filters, the page resets to the first page where needed and sends a new query to `fetchEmployees`.

`fetchEmployees` calls Axios with query params. The Axios adapter filters the mock dataset by search, department, and role, then sorts by Role or Department, then slices the requested page. The table receives only the rows for the current page plus the total count.

The filter modal keeps draft values locally. Changes inside the modal do not affect the table until the user clicks `Apply filters`. This prevents partial form edits from triggering unnecessary requests.

## Tech Decisions

React 18 is used because it matches the assignment requirement and provides a stable ecosystem for MUI v5.

TypeScript 5 is configured with `strict: true` to make table models, filter state, API query params, and mock responses explicit and safer to change.

Vite is used as the build tool because it gives a lightweight React + TypeScript setup with fast local development and simple production builds.

MUI v5 is used as the main component library. It provides consistent accessible primitives for the layout, dialog, form controls, buttons, chips, and theming. MUI DataGrid was chosen for the table because it has built-in server modes for pagination, sorting, and filtering, which fits the assignment directly.

Axios is used even though the backend is mocked. A custom adapter gives the same calling style as a real HTTP API, so replacing the mock implementation with real endpoints later would mostly affect `employeesApi.ts`.

The UI uses a restrained dashboard-style design rather than a marketing layout. The focus is on repeated operational use: readable table columns, compact filters, clear metrics, predictable actions, and responsive behavior.

Routing is intentionally minimal. The app only needs the employees page and a fallback 404 page, so a small pathname switch avoids adding `react-router-dom` for such a small route surface.

## Architectural Decisions

The main page keeps data-fetching state in one place because pagination, sorting, filters, loading, and errors all describe the same server query. Splitting those states across multiple unrelated components would make it easier for the UI and query params to drift out of sync.

The table component owns the filter modal visibility because the filter action visually belongs to the table header. The page still owns the actual filter values because those values are part of the server query and affect data loading.

The active filters are rendered as chips to make the current query visible without reopening the modal. Department chips use the same label style as Role, for example `Department: Engineering`, so all active filters read consistently.

The mock backend is behind an API function instead of being called directly from components. This keeps components independent from the data source and makes the app easier to migrate to a real backend later.

Server-side DataGrid modes are used deliberately. The table does not sort, filter, or paginate local rows by itself; it reports user intent through callbacks, then renders the response returned from the mock API.

Custom icons are stored under `src/assets/icons` because they are visual assets shared across components. They are implemented as MUI `SvgIcon` components so they inherit theme color, size, and button icon behavior naturally.

CSS is kept global and small because the app has one main screen and a few shared layout classes. MUI handles component-level styling, while `App.css` handles page shells, panels, and reusable visual treatments.
