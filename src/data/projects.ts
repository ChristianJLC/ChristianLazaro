export interface Project {
  title: string;
  description: string;
  tags: string[];
  demoUrl: string;
  codeUrl: string;
  glyph: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: 'Iskra',
    description:
      'Panel personal para ejercicio, estudio, tareas y finanzas, con nutrición asistida por IA: analiza fotos de comida y calcula calorías y macros al instante. Acceso por invitación: si quieres probarlo como tester, contáctame.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'JWT', 'Recharts', 'Resend', 'API Anthropic'],
    demoUrl: 'https://iskra-iota.vercel.app/',
    codeUrl: '#',
    glyph: '01',
    image: '/projects/proyecto1.jpg',
  },
  {
    title: 'Reservación de salas',
    description:
      'API REST para gestionar usuarios, salas y reservas, con modelado de datos en MongoDB, autenticación JWT y arquitectura MVC.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'APIs Rest', 'JWT/Middleware', 'Arquitectura MVC', 'Git'],
    demoUrl: '#',
    codeUrl: 'https://github.com/ChristianJLC/bookly-js',
    glyph: '02',
    image: '/projects/proyecto2.jpg',
  },
  {
    title: 'Web de inventario',
    description:
      'Sistema web de inventario para gestionar productos, stock, proveedores, clientes, compras y ventas en tiempo real. Demo desplegada en producción: credenciales disponibles en el README.',
    tags: ['Next.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'NextAuth', 'API Routes', 'Zod', 'Git'],
    demoUrl: 'https://web-vp32.onrender.com/login?callbackUrl=%2F',
    codeUrl: 'https://github.com/ChristianJLC/web',
    glyph: '03',
    image: '/projects/proyecto3.png',
  },
];
