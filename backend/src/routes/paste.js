import express from 'express';
import { createPaste, getPaste } from '../models/Paste.js';
import { nanoid } from 'nanoid';

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ error: 'Content is required' });

    const id = nanoid(8);
    await createPaste({ _id: id, content });

    res.status(201).json({ id, url: `/paste/${id}` });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const paste = await getPaste(req.params.id);
    if (!paste) return res.status(404).json({ error: 'Paste not found' });

    res.json({ content: paste.content, createdAt: paste.createdAt });
  } catch (err) {
    next(err);
  }
});

export default router;