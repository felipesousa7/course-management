import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar usuários de exemplo
  const hashedPassword = await bcrypt.hash('123456', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@test.com',
      password: hashedPassword
    }
  });

  const regularUser = await prisma.user.upsert({
    where: { email: 'user@test.com' },
    update: {},
    create: {
      name: 'Usuário Teste',
      email: 'user@test.com',
      password: hashedPassword
    }
  });

  console.log('✅ Usuários criados:', { 
    admin: adminUser.email, 
    user: regularUser.email 
  });

  // Criar pessoas de exemplo
  const person1 = await prisma.person.upsert({
    where: { cpf: '85561494058' },
    update: {},
    create: {
      name: 'João Silva',
      email: 'joao.silva@email.com',
      cpf: '85561494058'
    }
  });

  const person2 = await prisma.person.upsert({
    where: { cpf: '41444875043' },
    update: {},
    create: {
      name: 'Maria Santos',
      email: 'maria.santos@email.com',
      cpf: '41444875043'
    }
  });

  const person3 = await prisma.person.upsert({
    where: { cpf: '69884090092' },
    update: {},
    create: {
      name: 'Pedro Oliveira',
      email: 'pedro.oliveira@email.com',
      cpf: '69884090092'
    }
  });

  console.log('✅ Pessoas criadas:', { person1: person1.name, person2: person2.name, person3: person3.name });

  // Criar cursos de exemplo
  let course1 = await prisma.course.findFirst({ where: { name: 'Desenvolvimento Web com React' } });
  if (!course1) {
    course1 = await prisma.course.create({
      data: {
        name: 'Desenvolvimento Web com React',
        description: 'Curso completo de desenvolvimento web usando React.js',
        workload: 40,
        startDate: new Date('2024-06-01'),
        endDate: new Date('2024-07-15')
      }
    });
  }

  let course2 = await prisma.course.findFirst({ where: { name: 'Node.js e APIs REST' } });
  if (!course2) {
    course2 = await prisma.course.create({
      data: {
        name: 'Node.js e APIs REST',
        description: 'Desenvolvimento de APIs RESTful com Node.js',
        workload: 35,
        startDate: new Date('2024-07-01'),
        endDate: new Date('2024-08-15')
      }
    });
  }

  let course3 = await prisma.course.findFirst({ where: { name: 'Banco de Dados PostgreSQL' } });
  if (!course3) {
    course3 = await prisma.course.create({
      data: {
        name: 'Banco de Dados PostgreSQL',
        description: 'Fundamentos e práticas avançadas com PostgreSQL',
        workload: 30,
        startDate: new Date('2024-08-01'),
        endDate: new Date('2024-09-15')
      }
    });
  }

  console.log('✅ Cursos criados:', { course1: course1.name, course2: course2.name, course3: course3.name });

  // Criar inscrições de exemplo
  await prisma.enrollment.createMany({
    data: [
      {
        personId: person1.id,
        courseId: course1.id,
        active: true,
        grade: 8.5
      },
      {
        personId: person1.id,
        courseId: course2.id,
        active: true,
        grade: 9.0
      },
      {
        personId: person2.id,
        courseId: course1.id,
        active: true,
        grade: 7.5
      },
      {
        personId: person3.id,
        courseId: course3.id,
        active: false,
        grade: 6.0
      }
    ],
    skipDuplicates: true
  });

  console.log('✅ Inscrições criadas:', { 
    enrollment1: `${person1.name} -> ${course1.name}`,
    enrollment2: `${person1.name} -> ${course2.name}`,
    enrollment3: `${person2.name} -> ${course1.name}`,
    enrollment4: `${person3.name} -> ${course3.name}`
  });

  console.log('🎉 Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('❌ Erro durante o seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
