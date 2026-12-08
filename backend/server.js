
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

import authRoutes from './src/routes/authRoutes.js';
import clientRoutes from './src/routes/clientRoutes.js';
import projectRoutes from './src/routes/projectRoutes.js';
import invoiceRoutes from './src/routes/invoiceRoutes.js';
import { requireAuth } from './src/middleware/auth.js';

dotenv.config();
console.log("Mongo URL:", process.env.MONGO_URI ? "FOUND" : "NOT FOUND");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (_, res) => {
    res.json({ message: 'FreelanceFlow API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/clients', requireAuth, clientRoutes);
app.use('/api/projects', requireAuth, projectRoutes);
app.use('/api/invoices', requireAuth, invoiceRoutes);

app.get('/api/dashboard', requireAuth, async (req, res) => {
    const [clients, projects, invoices] = await Promise.all([
        mongoose.model('Client').countDocuments({ user: req.user.id }),
        mongoose.model('Project').find({ user: req.user.id }),
        mongoose.model('Invoice').find({ user: req.user.id })
    ]);

    res.json({
        clients,
        projects: projects.length,
        activeProjects: projects.filter(p => p.status !== 'Completed').length,
        completedProjects: projects.filter(p => p.status === 'Completed').length,
        pendingAmount: invoices
            .filter(i => i.status !== 'Paid')
            .reduce((sum, i) => sum + i.amount, 0)
    });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({
        message: err.message || 'Server error'
    });
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('MongoDB connection failed:', err.message);
    });
