import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const password = await hash('password123');

  const institution = await prisma.institution.upsert({
    where: { name: 'Northwood University' },
    update: {},
    create: {
      name: 'Northwood University',
      region: 'North'
    }
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@edubloom.ai' },
    update: {},
    create: {
      email: 'admin@edubloom.ai',
      password,
      firstName: 'Amina',
      lastName: 'Cole',
      role: Role.ADMIN,
      institutionId: institution.id
    }
  });

  const faculty = await prisma.user.upsert({
    where: { email: 'faculty@edubloom.ai' },
    update: {},
    create: {
      email: 'faculty@edubloom.ai',
      password,
      firstName: 'Leena',
      lastName: 'Patel',
      role: Role.FACULTY,
      institutionId: institution.id
    }
  });

  const guardian = await prisma.user.upsert({
    where: { email: 'guardian@edubloom.ai' },
    update: {},
    create: {
      email: 'guardian@edubloom.ai',
      password,
      firstName: 'Marcus',
      lastName: 'Liu',
      role: Role.GUARDIAN
    }
  });

  const student = await prisma.student.upsert({
    where: { email: 'student@edubloom.ai' },
    update: {
      riskScore: 0.27,
      gpa: 3.2,
      attendance: 0.89,
      quizAvg: 82,
      assignmentsOnTime: 0.92,
      lmsActivity: 0.74
    },
    create: {
      firstName: 'Avery',
      lastName: 'Johnson',
      email: 'student@edubloom.ai',
      program: 'STEM Excellence',
      institutionId: institution.id,
      facultyId: faculty.id,
      guardianId: guardian.id,
      riskScore: 0.27,
      gpa: 3.2,
      attendance: 0.89,
      quizAvg: 82,
      assignmentsOnTime: 0.92,
      lmsActivity: 0.74
    }
  });

  await prisma.alert.createMany({
    data: [
      {
        studentId: student.id,
        userId: admin.id,
        message: 'AI detected a dip in LMS engagement for Avery.'
      },
      {
        studentId: student.id,
        userId: faculty.id,
        message: 'Faculty coaching session scheduled for Friday.'
      }
    ],
    skipDuplicates: true
  });

  await prisma.note.createMany({
    data: [
      {
        studentId: student.id,
        userId: faculty.id,
        content: 'Reviewed project milestones and set focus for next sprint.'
      }
    ],
    skipDuplicates: true
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async error => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
