import { signupService, loginService } from '../services/authService.js';

function handleAuthError(err, res) {
  if (err.statusCode) {
    return res.status(err.statusCode).json({ message: err.message });
  }
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({ message: err.errors[0]?.message || 'Validation error.' });
  }
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ message: 'Email already registered.' });
  }
  console.error(err);
  return res.status(500).json({ message: 'Server error.' });
}

export async function signup(req, res) {
  try {
    const result = await signupService(req.body);

    return res.status(201).json({
      message: 'Signup successful.',
      ...result,
    });

  } catch (err) {
    return handleAuthError(err, res);
  }
}


export async function login(req, res) {
  try {
    const result = await loginService(req.body);

    return res.status(200).json({
      message: 'Login successful.',
      ...result,
    });

  } catch (err) {
    return handleAuthError(err, res);
  }
}
