import type { Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/verifyToken';
import { prisma } from '../prisma/client';

export async function getUsers(_req: AuthenticatedRequest, res: Response) {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      institution: { select: { id: true, name: true } },
      createdAt: true
    }
  });
  return res.json({ data: users });
}

export async function getUser(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      institution: { select: { id: true, name: true } },
      createdAt: true
    }
  });
  if (!user) {
    return res.status(404).json({ error: 'Not found', details: 'User not found' });
  }
  return res.json({ data: user });
}

export async function updateUser(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const { firstName, lastName, role, institutionId } = req.body;

  const updated = await prisma.user.update({
    where: { id },
    data: {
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
      role: true,
      institution: { select: { id: true, name: true } }
    }
  });
  return res.json({ data: updated });
}

export async function deleteUser(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  await prisma.user.delete({ where: { id } });
  return res.status(204).send();
}
