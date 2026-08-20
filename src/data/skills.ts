export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Interfaces rápidas, accesibles y responsive.',
    skills: ['HTML5', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind', 'Next.js', 'Recharts'],
  },
  {
    title: 'Backend',
    description: 'APIs y servicios robustos del lado del servidor.',
    skills: [
      'Node.js',
      'Express',
      'Python',
      'REST APIs',
      'PostgreSQL',
      'MongoDB',
      'Firebase',
      'Prisma',
      'JWT/NextAuth',
      'Zod',
      'Resend',
    ],
  },
  {
    title: 'UX / UI',
    description: 'Diseño centrado en el usuario y en el detalle.',
    skills: ['Figma', 'Diseño Responsive', 'Accesibilidad (a11y)', 'Design Systems'],
  },
  {
    title: 'Herramientas',
    description: 'Flujo de trabajo moderno y despliegue continuo.',
    skills: ['Git & GitHub', 'Render', 'Vite', 'Vercel', 'CI/CD'],
  },
];
