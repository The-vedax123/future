import BusinessIdea from '../models/BusinessIdea.js';

const riskOrder = { Low: 1, Medium: 2, High: 3 };

export const createBusinessIdea = async (req, res) => {
  try {
    const idea = await BusinessIdea.create(req.body);
    res.status(201).json(idea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBusinessIdeas = async (req, res) => {
  try {
    const ideas = await BusinessIdea.find().sort({ createdAt: -1 });
    res.json(ideas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBusinessIdeaById = async (req, res) => {
  try {
    const idea = await BusinessIdea.findById(req.params.id);
    if (!idea) return res.status(404).json({ message: 'Business idea not found' });
    res.json(idea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const recommendBusinessIdeas = async (req, res) => {
  try {
    const { availableCapital, skill, locationType, goal, riskLevel } = req.body;
    const ideas = await BusinessIdea.find();
    const userRisk = riskOrder[riskLevel] || 2;

    const scored = ideas
      .map((idea) => {
        let score = 0;
        if (availableCapital >= idea.minCapital && availableCapital <= idea.maxCapital * 1.5) score += 30;
        else if (availableCapital >= idea.minCapital) score += 15;

        if (idea.bestLocation?.includes(locationType)) score += 25;
        if (idea.skillRequired?.toLowerCase().includes(skill?.toLowerCase()) || skill === 'Any') score += 20;
        if (idea.goalTags?.includes(goal)) score += 15;

        const ideaRisk = riskOrder[idea.riskLevel] || 2;
        if (ideaRisk <= userRisk) score += 10;

        return { idea, score };
      })
      .filter((s) => s.score >= 20)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((s) => s.idea);

    res.json(scored.length ? scored : ideas.slice(0, 5));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBusinessIdea = async (req, res) => {
  try {
    const idea = await BusinessIdea.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!idea) return res.status(404).json({ message: 'Business idea not found' });
    res.json(idea);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBusinessIdea = async (req, res) => {
  try {
    const idea = await BusinessIdea.findById(req.params.id);
    if (!idea) return res.status(404).json({ message: 'Business idea not found' });
    await idea.deleteOne();
    res.json({ message: 'Business idea removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
