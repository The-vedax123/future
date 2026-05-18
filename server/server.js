import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import incomeRoutes from './routes/incomeRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import savingsGoalRoutes from './routes/savingsGoalRoutes.js';
import businessIdeaRoutes from './routes/businessIdeaRoutes.js';
import investmentOptionRoutes from './routes/investmentOptionRoutes.js';
import profitRoutes from './routes/profitRoutes.js';
import scamRoutes from './routes/scamRoutes.js';
import learningRoutes from './routes/learningRoutes.js';
import savedIdeaRoutes from './routes/savedIdeaRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'KwachaGrow API is running' }));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/incomes', incomeRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/savings-goals', savingsGoalRoutes);
app.use('/api/business-ideas', businessIdeaRoutes);
app.use('/api/investment-options', investmentOptionRoutes);
app.use('/api/profit-calculations', profitRoutes);
app.use('/api/scam-checks', scamRoutes);
app.use('/api/learning', learningRoutes);
app.use('/api/saved-ideas', savedIdeaRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`KwachaGrow server running on port ${PORT}`));
