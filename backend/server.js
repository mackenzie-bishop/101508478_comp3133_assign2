require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const { createHandler } = require('graphql-http/lib/use/express');
const connectDB = require('./config/db');
const schema = require('./graphql/schema');
const resolvers = require('./graphql/resolvers');

const app = express();
connectDB();

app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: false }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.json({ imageUrl: `${baseUrl}/uploads/${req.file.filename}` });
});

app.get('/', (req, res) => {
  res.send('COMP3133 Assignment 2 Backend Running');
});

app.use('/graphql', createHandler({
  schema,
  rootValue: resolvers,
  context: (req) => req.raw
}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
