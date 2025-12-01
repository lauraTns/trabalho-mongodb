import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title:   { type: String, required: true, trim: true, minlength: 2 },
  done:    { type: Boolean, default: false, index: true },
  dueDate: { type: Date },
  tags:    { type: [String], default: [] },
  userId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

taskSchema.index({ userId: 1, done: 1, createdAt: -1 });
taskSchema.index({ tags: 1 });
taskSchema.index({ dueDate: 1 });

export const Task = mongoose.model('Task', taskSchema);