import express from 'express';
import cookieParser from 'cookie-parser';
import compress from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';

import contactRoutes from './routes/contact.routes.js';
import projectRoutes from './routes/project.routes.js';
import qualificationRoutes from './routes/qualification.routes.js';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';

const app = express();
const clientBuild = path.join(path.dirname(fileURLToPath(import.meta.url)), '../client/dist');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());

// Welcome message for the API
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to My Portfolio application.' });
});

app.use('/', contactRoutes);
app.use('/', projectRoutes);
app.use('/', qualificationRoutes);
app.use('/', userRoutes);
app.use('/', authRoutes);

// Serve the built React app. Images and JS/CSS files are cached by the browser
// so repeat visits load faster (performance optimization).
app.use(
  express.static(clientBuild, {
    maxAge: '7d',
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('index.html')) res.setHeader('Cache-Control', 'no-cache');
    },
  })
);

// Any other page (like /about or /contact) is handled by React Router
app.get(/^(?!\/api|\/auth).*/, (req, res) => {
  res.sendFile(path.join(clientBuild, 'index.html'));
});

export default app;
