import type { Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/verifyToken';
import { prisma } from '../prisma/client';
import { parse } from 'csv-parse/sync';

export async function listStudents(_req: AuthenticatedRequest, res: Response) {
  const students = await prisma.student.findMany({
    include: {
      institution: true,
      faculty: { select: { id: true, firstName: true, lastName: true } },
      guardian: { select: { id: true, firstName: true, lastName: true } }
    }
  });
  return res.json({ data: students });
}

export async function getStudent(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const student = await prisma.student.findUnique({
    where: { id },
    include: {
      institution: true,
      faculty: { select: { id: true, firstName: true, lastName: true } },
      guardian: { select: { id: true, firstName: true, lastName: true } },
      metrics: { orderBy: { recordedAt: 'desc' }, take: 10 }
    }
  });
  if (!student) {
    return res.status(404).json({ error: 'Not found', details: 'Student not found' });
  }
  return res.json({ data: student });
}

export async function importStudents(req: AuthenticatedRequest, res: Response) {
  const { csv, institutionId } = req.body;
  if (!csv || !institutionId) {
    return res.status(400).json({ error: 'Invalid payload', details: 'csv and institutionId required' });
  }

  const records = parse(csv, {
    columns: true,
    skip_empty_lines: true
  });

  const created = await prisma.$transaction(
    records.map((record: Record<string, string>) =>
      prisma.student.create({
        data: {
          firstName: record.firstName,
          lastName: record.lastName,
          email: record.email,
          program: record.program,
          institutionId,
          gpa: parseFloat(record.gpa ?? '0'),
          attendance: parseFloat(record.attendance ?? '0'),
          quizAvg: parseFloat(record.quizAvg ?? '0'),
          assignmentsOnTime: parseFloat(record.assignmentsOnTime ?? '0'),
          lmsActivity: parseFloat(record.lmsActivity ?? '0')
        }
      })
    )
  );

  return res.status(201).json({ data: created });
}

export async function getStudentMetrics(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const student = await prisma.student.findUnique({ where: { id } });
  if (!student) {
    return res.status(404).json({ error: 'Not found', details: 'Student not found' });
  }

  const metrics = await prisma.metric.findMany({
    where: { studentId: id },
    orderBy: { recordedAt: 'desc' },
    take: 20
  });

  return res.json({
    data: {
      student,
      metrics,
      summary: {
        gpa: student.gpa,
        attendance: student.attendance,
        quizAvg: student.quizAvg,
        assignmentsOnTime: student.assignmentsOnTime,
        lmsActivity: student.lmsActivity
      }
    }
  });
}

export async function createStudentNote(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const { content } = req.body;
  const userId = req.user?.sub;
  if (!content || !userId) {
    return res.status(400).json({ error: 'Invalid payload', details: 'content required' });
  }

  const note = await prisma.note.create({
    data: {
      studentId: id,
      userId,
      content
    }
  });
  return res.status(201).json({ data: note });
}

export async function listStudentNotes(req: AuthenticatedRequest, res: Response) {
  const { id } = req.params;
  const notes = await prisma.note.findMany({
    where: { studentId: id },
    include: { user: { select: { firstName: true, lastName: true, role: true } } },
    orderBy: { createdAt: 'desc' }
  });
  return res.json({ data: notes });
}
