import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'echorush3d_super_secret';

app.use(cors());
app.use(express.json());

// Middleware for authentication
const authenticate = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).send({ error: 'Please authenticate.' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).send({ error: 'Please authenticate.' });
    }
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 8);
        const user = await prisma.user.create({
            data: { username, email, password: hashedPassword }
        });
        const token = jwt.sign({ id: user.id }, JWT_SECRET);
        res.status(201).send({ user: { id: user.id, username: user.username }, token });
    } catch (err) {
        res.status(400).send({ error: 'User registration failed. Email or username might be taken.' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new Error();
        }
        const token = jwt.sign({ id: user.id }, JWT_SECRET);
        res.send({ user: { id: user.id, username: user.username }, token });
    } catch (err) {
        res.status(400).send({ error: 'Unable to login.' });
    }
});

// Score Routes
app.post('/api/scores', authenticate, async (req, res) => {
    const { value } = req.body;
    try {
        const score = await prisma.score.create({
            data: { value, userId: req.user.id }
        });
        res.status(201).send(score);
    } catch (err) {
        res.status(400).send({ error: 'Failed to save score.' });
    }
});

// Leaderboard Routes
app.get('/api/leaderboard', async (req, res) => {
    try {
        const scores = await prisma.score.findMany({
            take: 10,
            orderBy: { value: 'desc' },
            include: { user: { select: { username: true } } }
        });
        res.send(scores);
    } catch (err) {
        res.status(500).send({ error: 'Could not fetch leaderboard.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
