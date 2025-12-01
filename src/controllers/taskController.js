import mongoose from 'mongoose';
import { Task } from '../models/Task.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.body);
  return res.status(201).json(task);
});

export const listTasks = asyncHandler(async (req, res) => {
  const { userId, tag, done } = req.query;
  const filter = {};

  if (userId) filter.userId = userId;
  if (tag) filter.tags = tag;
  if (done !== undefined) filter.done = done === 'true';

  const tasks = await Task.find(filter).sort({ createdAt: -1 }).lean();
  return res.json(tasks);
});

export const markDone = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { $set: { done: true } },
    { new: true }
  );
  if (!task) return res.status(404).json({ error: 'Task não encontrada' });
  return res.json(task);
});

export const deleteTask = asyncHandler(async (req, res) => {
  const del = await Task.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ error: 'Task não encontrada' });
  return res.status(204).end();
});

export const topTags = asyncHandler(async (req, res) => {
  const { userId } = req.query;
  const match = {};
  if (userId) match.userId = new mongoose.Types.ObjectId(userId);

  const pipeline = [
    { $match: match },
    { $unwind: '$tags' },
    { $group: { _id: '$tags', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ];

  const result = await Task.aggregate(pipeline);
  return res.json(result.map(r => ({ tag: r._id, count: r.count })));
});