import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function authenticate(req, res, next) {
  try { const token = req.headers.authorization?.replace('Bearer ', ''); if (!token) throw new Error(); const { id } = jwt.verify(token, process.env.JWT_SECRET); const user = await User.findById(id); if (!user?.isActive) throw new Error(); req.user = user; next(); } catch { res.status(401).json({ message: 'Authentication required' }); }
}
export const allow = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Insufficient permissions' });
