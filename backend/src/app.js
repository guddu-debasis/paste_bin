import express from 'express';
import cors from 'cors';
import pasteRoutes from './routes/paste.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: 'https://paste-bin-flax.vercel.app' }));
app.use(express.json());

app.use('/paste', pasteRoutes);

app.use(errorHandler);

export default app;