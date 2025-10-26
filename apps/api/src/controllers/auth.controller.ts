import type { Request, Response } from 'express';
import { prisma } from '../prisma/client';
import { hash, verify } from 'argon2';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../lib/jwt';

export async function register(req: Request, res: Response) {
  const { email, password, firstName, lastName, role = 'STUDENT', institutionId } = req.body;
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({ error: 'Invalid payload', details: 'Missing required fields' });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({ error: 'Conflict', details: 'User already exists' });
  }

  const hashedPassword = await hash(password);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role,
      institutionId
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true
    }
  });

  return res.status(201).json({ data: user });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Invalid payload', details: 'Email and password required' });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials', details: 'User not found' });
  }

  const isValid = await verify(user.password, password);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials', details: 'Password incorrect' });
  }

  const payload = { sub: user.id, role: user.role, email: user.email };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return res.json({
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role
    }
  });
}

export async function refresh(req: Request, res: Response) {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(400).json({ error: 'Invalid payload', details: 'Refresh token required' });
  }

  try {
    const payload = verifyRefreshToken(refreshToken);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized', details: 'User not found' });
    }
    const newAccessToken = generateAccessToken({ sub: user.id, role: user.role, email: user.email });
    return res.json({ accessToken: newAccessToken });
  } catch (error) {
    return res.status(401).json({ error: 'Unauthorized', details: 'Invalid refresh token' });
  }
}

export function logout(_req: Request, res: Response) {
  return res.json({ message: 'Logged out' });
}
