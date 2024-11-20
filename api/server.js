const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());

// FIXME: Using env vars now but still falling back to hardcoded strings locally. 
const pool = new Pool({
  user: process.env.DB_USER || 'dubai_admin',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'proptech_db',
  password: process.env.DB_PASS || 'supersecretpassword',
  port: 5432,
});

app.get('/api/properties', async (req, res) => {
  try {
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
