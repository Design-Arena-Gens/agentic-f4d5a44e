import type { Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/verifyToken';
import { prisma } from '../prisma/client';

export async function createNote(req: AuthenticatedRequest, res: Response) {
  const { studentId, content } = req.body;
  const userId = req.user?.sub;
  if (!studentId || !content || !userId) {
    return res.status(400).json({ error: 'Invalid payload', details: 'studentId and content required' });
  }

  const note = await prisma.note.create({
    data: {
      studentId,
      userId,
      content
    }
  });
  return res.status(201).json({ data: note });
}

export async function getNotesByStudent(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const notes = await prisma.note.findMany({
    where: { studentId: id },
    include: {
      user: { select: { firstName: true, lastName: true, role: true } }
    },
    orderBy: { createdAt: 'desc' }
  });
  return res.json({ data: notes });
}
