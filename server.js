import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const distPath = path.join(__dirname, 'dist');

// Serve static assets (JS, CSS, media) normally with 200 OK
app.use(express.static(distPath, { index: false }));

// Serve the root route normally or as 404 depending on deployment preference
app.get('/', (req, res) => {
  res.status(404).sendFile(path.join(distPath, 'index.html'));
});

// Catch-all route returning genuine HTTP 404 status with the interactive Hostel 404 experience
app.use((req, res) => {
  res.status(404).sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Hostel 404 server running on http://localhost:${PORT}`);
});
