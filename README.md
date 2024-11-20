# Dubai Proptech Valuation Engine

A Geospatial AI pricing engine for Dubai real estate. Evaluates property prices dynamically using machine learning and visualizes them on a 3D map.

## Stack
* PostgreSQL + PostGIS
* Node.js + Express.js
* Python + LightGBM
* Next.js + Mapbox GL JS

## Architecture

```mermaid
graph TD
    A[Next.js Mapbox] -->|REST API| B[Node.js Express]
    B -->|SQL Queries| C[(PostGIS Database)]
    D[Python ML Engine] -->|Model Weights| B
    D -->|Read Data| C
```
