import db from '../models/index.js';
import { hashPassword, comparePassword, generateAuthToken } from '../utils/authUtils.js';

const { User } = db;

export async function signupService({ name, email, password } = {}) {

  if (!name || !email || !password) {
    const err = new Error('Name, email, and password are required.');
    err.statusCode = 400;
    throw err;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ where: { email: normalizedEmail } });

  if (existingUser) {
    const err = new Error('Email already registered.');
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  const token = generateAuthToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      isPremium: Boolean(user.isPremium),
    },
  };
}

export async function loginService({ email, password } = {}) {
    
  if (!email || !password) {
    const err = new Error('Email and password are required.');
    err.statusCode = 400;
    throw err;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ where: { email: normalizedEmail } });
  if (!user) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }

  const token = generateAuthToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      isPremium: Boolean(user.isPremium),
    },
  };
}
