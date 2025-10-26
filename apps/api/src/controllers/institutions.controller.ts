import type { Request, Response } from 'express';
import { prisma } from '../prisma/client';

export async function listInstitutions(_req: Request, res: Response) {
  const institutions = await prisma.institution.findMany({
    include: {
      students: true,
      users: true
    }
  });
  return res.json({ data: institutions });
}

export async function createInstitution(req: Request, res: Response) {
  const { name, region } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Invalid payload', details: 'name required' });
  }
  const institution = await prisma.institution.create({ data: { name, region } });
  return res.status(201).json({ data: institution });
}

export async function updateInstitution(req: Request, res: Response) {
  const { id } = req.params;
  const { name, region } = req.body;
  const institution = await prisma.institution.update({
    where: { id },
    data: { name, region }
  });
  return res.json({ data: institution });
}

export async function deleteInstitution(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.institution.delete({ where: { id } });
  return res.status(204).send();
}
