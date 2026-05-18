import ScamCheck from '../models/ScamCheck.js';
import { analyzeScamMessage } from '../utils/scamChecker.js';

export const createScamCheck = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) {
      return res.status(400).json({ message: 'Please paste a message to check' });
    }
    const result = analyzeScamMessage(message);
    const record = await ScamCheck.create({
      userId: req.user._id,
      message,
      ...result,
    });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getScamChecks = async (req, res) => {
  try {
    const checks = await ScamCheck.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(checks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getScamCheckById = async (req, res) => {
  try {
    const check = await ScamCheck.findOne({ _id: req.params.id, userId: req.user._id });
    if (!check) return res.status(404).json({ message: 'Scam check not found' });
    res.json(check);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteScamCheck = async (req, res) => {
  try {
    const check = await ScamCheck.findOne({ _id: req.params.id, userId: req.user._id });
    if (!check) return res.status(404).json({ message: 'Scam check not found' });
    await check.deleteOne();
    res.json({ message: 'Scam check removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const analyzeScam = async (req, res) => {
  const { message } = req.body;
  if (!message?.trim()) {
    return res.status(400).json({ message: 'Please paste a message to check' });
  }
  res.json(analyzeScamMessage(message));
};
