import jwt from 'jsonwebtoken';
const jwtSecret = process.env.JWT_SECRET || 'secretkey';

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Invalid token' });

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded; // user info in req.user
    next();
  } catch (err) {
    res.status(403).json({ message: 'Token is not valid' });
  }
};
