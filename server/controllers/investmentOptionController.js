import InvestmentOption from '../models/InvestmentOption.js';

const riskOrder = { Low: 1, Medium: 2, High: 3 };

export const createInvestmentOption = async (req, res) => {
  try {
    const option = await InvestmentOption.create(req.body);
    res.status(201).json(option);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInvestmentOptions = async (req, res) => {
  try {
    const options = await InvestmentOption.find().sort({ createdAt: -1 });
    res.json(options);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInvestmentOptionById = async (req, res) => {
  try {
    const option = await InvestmentOption.findById(req.params.id);
    if (!option) return res.status(404).json({ message: 'Investment option not found' });
    res.json(option);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const recommendInvestmentOptions = async (req, res) => {
  try {
    const { availableMoney, riskLevel, goal, timePeriod } = req.body;
    const options = await InvestmentOption.find();
    const userRisk = riskOrder[riskLevel] || 2;

    const scored = options
      .map((opt) => {
        let score = 0;
        if (availableMoney >= opt.minimumAmount) score += 30;
        if (opt.timePeriod?.includes(timePeriod)) score += 25;
        if (opt.goalTags?.includes(goal)) score += 25;
        const optRisk = riskOrder[opt.riskLevel] || 2;
        if (optRisk <= userRisk) score += 20;
        return { opt, score };
      })
      .filter((s) => s.score >= 25)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((s) => s.opt);

    res.json(scored.length ? scored : options.slice(0, 4));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateInvestmentOption = async (req, res) => {
  try {
    const option = await InvestmentOption.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!option) return res.status(404).json({ message: 'Investment option not found' });
    res.json(option);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteInvestmentOption = async (req, res) => {
  try {
    const option = await InvestmentOption.findById(req.params.id);
    if (!option) return res.status(404).json({ message: 'Investment option not found' });
    await option.deleteOne();
    res.json({ message: 'Investment option removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
