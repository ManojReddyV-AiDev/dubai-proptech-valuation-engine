-- FIXME: maybe create an index on the geom column later, queries are gonna be slow once we hit 1M+ rows
CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE properties (
    id SERIAL PRIMARY KEY,
    price_aed NUMERIC(15, 2),
    bedrooms INT,
    bathrooms INT,
    area_sqft NUMERIC(10, 2),
    location GEOMETRY(Point, 4326)
);
