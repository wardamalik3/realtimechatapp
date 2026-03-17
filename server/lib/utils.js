import jwt from 'jsonwebtoken';

export const generateToken = (userid) => {
  return jwt.sign({ userid }, process.env.JWT_SECRET);
};
