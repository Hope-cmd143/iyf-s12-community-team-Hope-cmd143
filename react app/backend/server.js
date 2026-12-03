require('dotenv').config();
const express = require('express');
const requestLogger = require('./src/middleware/requestLogger');
const errorHandler = require('./src/middleware/errorHandler');
const postsRoutes = require('./src/routes/postsRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(requestLogger);

app.get('/', (req, res) => {
  res.status(200).json({ message: 'CommunityHub API is running' });
});

app.use('/api/posts', postsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server listening on http://127.0.0.1:${PORT}`);
});