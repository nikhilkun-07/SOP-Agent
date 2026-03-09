import mongoose from 'mongoose';

const chunkSchema = new mongoose.Schema({
  text: String,
  embedding: [Number],
  source: String,
  page: Number,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  metadata: Object,
}, { timestamps: true });

export default mongoose.model('Chunk', chunkSchema);