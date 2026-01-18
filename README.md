# Incidents UI – Frontend Coding Challenge

## Overview

This project implements a responsive **Incidents Viewer** as part of a frontend coding challenge.

The application consumes a provided fake API, aggregates and normalises incident data, and displays it using either a **table** or **list** layout depending on screen size. The solution focuses on **production-quality code**, **clear separation of concerns**, and **maintainability**, rather than minimal demo-style implementation.

---

## Technology Choices

* **React (Functional Components + Hooks)**
  Chosen for clarity, composability, and alignment with the organisation’s stated technology stack.

* **Vite**
  Used for fast local development and simple static builds suitable for deployment to CDN-based hosting.

* **styled-components**
  Used to co-locate styles with components, avoid global CSS conflicts, and keep feature-level styling encapsulated and scalable.

---

## Project Structure

The project uses a **feature-based folder structure**:

```
src/
 ├─ feature/incidents/
 │   ├─ IncidentsContainer.jsx
 │   ├─ IncidentsTable.jsx
 │   ├─ IncidentsList.jsx
 │   ├─ IncidentRow.jsx
 │   ├─ PriorityIcon.jsx
 │   ├─ Incidents.styles.js
 │   └─ services
 |     └─ incidents.service.js
 ├─ hooks/
 │   └─ useWindowWidth.js
 ├─ App.jsx
 └─ main.jsx
```

This structure keeps related components, styles, and business logic together, making the codebase easier to reason about and extend.

---

## Data Flow & Architecture

* **IncidentsContainer**

  * Owns data fetching, loading, and error state
  * Determines layout (table vs list) based on viewport width
  * Passes processed data to presentational components

* **Service Layer (`services/incidents.service.js`)**

  * Fetches locations and incidents from the fake API
  * Flattens incidents across locations
  * Deduplicates incidents by ID
  * Enriches incidents with derived fields (location name, formatted date, priority label)
  * Sorts incidents according to business rules

* **Presentational Components**

  * `IncidentsTable` and `IncidentsList` render UI only
  * `IncidentRow` centralises rendering logic for both layouts
  * `PriorityIcon` encapsulates priority-to-icon mapping

---

## Business Logic Decisions

### Deduplication

Incidents are deduplicated using a `Map` keyed by `incident.id`.

### Sorting

Incidents are sorted by:

1. **Priority (ascending)** — High (1) → Medium (2) → Low (3)
2. **DateTime (descending)** — Newest incidents first

This directly reflects the stated requirements.

### Normalisation

The fake API exposes `datetime` fields. These are normalised in the service layer into a UI-friendly `dateTime` field to prevent backend naming conventions leaking into components.

---

## Date & Time Formatting

Date/time values are formatted explicitly to match the provided screenshots and avoid browser- or locale-dependent inconsistencies.

```js
toLocaleString('en-US', {
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true
})
```

**Example output:**
`6/15/2017, 4:28:28 PM`

---

## Responsive Behaviour

* **Viewport ≥ 600px** → Table layout
* **Viewport < 600px** → List layout

The layout switch is handled at the component level rather than via CSS hiding, keeping the DOM minimal and improving accessibility and clarity.

---

## Styling

All styles are implemented using **styled-components** and scoped to the incidents feature.
Hover states and layout behaviour closely follow the provided screenshots.

---

## Fake API Usage

* The provided fake API was consumed without modifying its logic or data (except for description - had to add it after confirming with Ratika)
* The file extension was restored to `.js` to enable module resolution.
* API methods used:

  * `getLocations()`
  * `getIncidentsByLocationId(locationId)`

---

## Deployment Strategy

The application builds to static assets and can be deployed via:

* CDN-based hosting (e.g. S3 + CloudFront, Azure Static Web Apps, Netlify)
* A simple Node or Nginx static server

The service layer abstraction makes it trivial to replace the fake API with a real backend in future.

---

## Running the Project

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

---

## Time Spent

Approximately **3–4 hours**, including:

* Project setup
* UI structure and styling
* Data integration
* Final polish and documentation

---

## Potential Improvements

* Add unit tests for data utilities (sorting and deduplication)
* Introduce error boundaries for improved resilience
* Improve accessibility with additional ARIA attributes
* Add pagination or filtering for larger datasets

---

## Notes

This exercise was treated as a **production-style feature** rather than a demo.
Happy to discuss design decisions, trade-offs, and potential improvements during review.
