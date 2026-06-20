import mongoose from 'mongoose';

const pasteSchema = new mongoose.Schema({
  _id: { type: String },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
});

pasteSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Paste = mongoose.model('Paste', pasteSchema);

export const createPaste = ({ _id, content }) => {
  return Paste.create({ _id, content });
};

export const getPaste = (id) => {
  return Paste.findById(id);
};

export default Paste;