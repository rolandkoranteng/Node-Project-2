import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// --------------------------
// __dirname for ES modules
// --------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --------------------------
// Multer configuration
// --------------------------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads')); // Save in uploads folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname); // Unique filename
  },
});

const upload = multer({ storage: storage });

// --------------------------
// Serve static files
// --------------------------
app.use(express.static(path.join(__dirname, 'public'))); // CSS, JS, HTML
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Uploaded files

// --------------------------
// Routes
// --------------------------

// Serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Handle file uploads
app.post('/upload', upload.array('myFiles', 5), (req, res) => {
  console.log(req.files); // Logs uploaded file info to terminal
  res.send('Files uploaded successfully!');
});

// --------------------------
// Start the server
// --------------------------
const PORT = 9000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
