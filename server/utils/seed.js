import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import BusinessIdea from '../models/BusinessIdea.js';
import InvestmentOption from '../models/InvestmentOption.js';
import LearningContent from '../models/LearningContent.js';
import { businessIdeas, investmentOptions, learningLessons } from './seedData.js';

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected for seeding...');

    await BusinessIdea.deleteMany();
    await InvestmentOption.deleteMany();
    await LearningContent.deleteMany();

    await BusinessIdea.insertMany(businessIdeas);
    await InvestmentOption.insertMany(investmentOptions);
    await LearningContent.insertMany(learningLessons);
    console.log('Seeded business ideas, investments, and lessons');

    const adminEmail = 'admin@kwachagrow.com';
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      admin = await User.create({
        fullName: 'KwachaGrow Admin',
        email: adminEmail,
        password: 'Admin12345',
        role: 'admin',
      });
      console.log('Admin user created');
    } else {
      admin.role = 'admin';
      admin.password = 'Admin12345';
      await admin.save();
      console.log('Admin user updated');
    }

    console.log('Seed completed successfully');
    console.log('Admin login: admin@kwachagrow.com / Admin12345');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
