import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { eq } from 'drizzle-orm';
import { getDB } from '../config/db.js';
import { users } from '../models/schema.js';

const signToken = (user) => jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

const toSafeUser = (user) => ({
  id: user.id,
  email: user.email,
  role: user.role,
  firstName: user.firstName,
  lastName: user.lastName
});

export const signup = async (req, res) => {
  try {
    const { email, password, role, firstName, lastName } = req.body;
    if (!email || !password || !role) return res.status(400).json({ message: 'Email, password, role required' });
    if (!['hr', 'candidate'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    
    const db = getDB();
    const existing = await db.select().from(users).where(eq(users.email, email.toLowerCase()));
    if (existing.length > 0) return res.status(409).json({ message: 'Email already registered' });
    
    const passwordHash = await bcrypt.hash(password, 10);
    const [user] = await db.insert(users).values({
      email: email.toLowerCase(),
      passwordHash,
      role,
      firstName,
      lastName
    }).returning();
    
    const token = signToken(user);
    return res.status(201).json({ token, user: toSafeUser(user) });
  } catch (e) {
    console.error('Signup error:', e);
    return res.status(500).json({ message: 'Signup failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = getDB();
    const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    
    const token = signToken(user);
    return res.json({ token, user: toSafeUser(user) });
  } catch (e) {
    console.error('Login error:', e);
    return res.status(500).json({ message: 'Login failed' });
  }
};

export const me = async (req, res) => {
  try {
    const db = getDB();
    const [user] = await db.select().from(users).where(eq(users.id, req.user.id));
    if (!user) return res.status(404).json({ message: 'Not found' });
    return res.json({ user: toSafeUser(user) });
  } catch (e) {
    console.error('Me error:', e);
    return res.status(500).json({ message: 'Failed to get user' });
  }
};
