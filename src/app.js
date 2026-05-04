const express = require('express');
const cors = require('cors');
const postRoutes = require('./routes/postRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// routes
app.use('/posts', postRoutes);

// health check (удобно для Artillery)
app.get('/', (req, res) => {
  res.send('LMS Forum API is running');
});

module.exports = app;