const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());

// TODO: move this to a .env file before someone pushes it to production and we get fired
const pool = new Pool({
  user: 'dubai_admin',
  host: 'localhost',
  database: 'proptech_db',
  password: 'supersecretpassword',
  port: 5432,
});

app.get('/api/properties', async (req, res) => {
  try {
    // dummy query for now, need to wire up the actual postgis st_asgeojson later
    const result = await pool.query('SELECT id, price_aed, ST_X(location) as lng, ST_Y(location) as lat FROM properties LIMIT 100');
    
    const geojson = {
      type: 'FeatureCollection',
      features: result.rows.map(row => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [row.lng, row.lat]
        },
        properties: {
          id: row.id,
          price: row.price_aed
        }
      }))
    };
    
    res.json(geojson);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
