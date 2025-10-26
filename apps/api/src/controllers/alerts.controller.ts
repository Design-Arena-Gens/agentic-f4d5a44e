import type { Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/verifyToken';
import { prisma } from '../prisma/client';
import { emitAlert } from '../services/realtime';

export async function listAlerts(req: AuthenticatedRequest, res: Response) {
  const alerts = await prisma.alert.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      student: { select: { firstName: true, lastName: true } },
      user: { select: { firstName: true, lastName: true, role: true } }
    }
  });
  return res.json({ data: alerts });
}

export async function createAlert(req: AuthenticatedRequest, res: Response) {
  const { studentId, message } = req.body;
  const userId = req.user?.sub;
  if (!studentId || !message || !userId) {
    return res.status(400).json({ error: 'Invalid payload', details: 'studentId and message required' });
  }

  const alert = await prisma.alert.create({
    data: {
      studentId,
      userId,
      message
    },
    include: {
      student: { select: { firstName: true, lastName: true } },
      user: { select: { firstName: true, lastName: true, role: true } }
    }
  });

  emitAlert('alert:new', {
    id: alert.id,
    title: 'New Alert',
    detail: `${alert.student.firstName} ${alert.student.lastName}: ${alert.message}`,
    time: 'Just now'
  });

  return res.status(201).json({ data: alert });
}

export async function markAlertRead(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const alert = await prisma.alert.update({
    where: { id },
    data: { read: true }
  });
  return res.json({ data: alert });
}
