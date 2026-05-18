import LearningContent from '../models/LearningContent.js';

export const createLearning = async (req, res) => {
  try {
    const content = await LearningContent.create(req.body);
    res.status(201).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLearning = async (req, res) => {
  try {
    const content = await LearningContent.find().sort({ createdAt: 1 });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLearningById = async (req, res) => {
  try {
    const content = await LearningContent.findById(req.params.id);
    if (!content) return res.status(404).json({ message: 'Lesson not found' });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLearning = async (req, res) => {
  try {
    const content = await LearningContent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!content) return res.status(404).json({ message: 'Lesson not found' });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLearning = async (req, res) => {
  try {
    const content = await LearningContent.findById(req.params.id);
    if (!content) return res.status(404).json({ message: 'Lesson not found' });
    await content.deleteOne();
    res.json({ message: 'Lesson removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
