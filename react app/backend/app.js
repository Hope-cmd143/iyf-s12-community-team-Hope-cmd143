const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => res.json({ message: 'CommunityHub API is running' }));
app.get('/api/posts', (req, res) => res.json([]));
app.listen(5000, '127.0.0.1', () => console.log('Server listening on http://127.0.0.1:5000'));