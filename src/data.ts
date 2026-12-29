export type Lang = 'en' | 'pt'
type Text = Record<Lang, string>
type Project = { name: Text; text: Text; stack: string; href?: string; image?: string; alt?: Text; kind?: string; featured?: boolean }

const same = (s: string): Text => ({ en: s, pt: s })

export const ui = {
  en: {
    title: 'Diulio Aires | Full Stack Developer', role: 'Full Stack Developer',
    lead: 'I build products from the interface down to the infrastructure: web apps with React and Node.js, and desktop tools with Rust and Tauri.',
    cta: 'View my work', place: 'Pelotas, Brazil', photo: 'Diulio Aires by a lake at sunset',
    bio: 'Software Engineering student at Unisenac Pelotas who likes shipping real tools people can install and use.',
    work: 'Professional work', workNote: 'Delivered with the team at Ponto a Ponto. These are internal systems, so only the sign-in screens are shown.',
    more: 'And more internal projects that can’t be shown publicly.',
    personal: 'Personal projects', experience: 'Experience', skills: 'Skills', nav: 'Sections', profile: 'Profile and contact', language: 'Language',
    toDark: 'Switch to dark theme', toLight: 'Switch to light theme',
    job: 'Full Stack Developer, Ponto a Ponto', jobDate: 'April 2026 to present',
    jobText: 'I build and maintain web applications end to end: interfaces, REST APIs, relational databases, role-based access and integrations that automate daily operations.',
    degree: 'Software Engineering, Unisenac Pelotas', degreeDate: "Bachelor's degree, expected June 2028",
    languages: 'Portuguese (native) and English (intermediate, conversational).',
  },
  pt: {
    title: 'Diulio Aires | Desenvolvedor Full Stack', role: 'Desenvolvedor Full Stack',
    lead: 'Construo produtos da interface à infraestrutura: aplicações web com React e Node.js e ferramentas desktop com Rust e Tauri.',
    cta: 'Ver meus trabalhos', place: 'Pelotas, RS', photo: 'Diulio Aires à beira de um lago ao pôr do sol',
    bio: 'Estudante de Engenharia de Software na Unisenac Pelotas que gosta de lançar ferramentas reais, para as pessoas instalarem e usarem.',
    work: 'Trabalho profissional', workNote: 'Entregas com a equipe da Ponto a Ponto. São sistemas internos, por isso aparecem só as telas de login.',
    more: 'E mais projetos internos que não podem ser mostrados publicamente.',
    personal: 'Projetos pessoais', experience: 'Experiência', skills: 'Habilidades', nav: 'Seções', profile: 'Perfil e contato', language: 'Idioma',
    toDark: 'Mudar para o tema escuro', toLight: 'Mudar para o tema claro',
    job: 'Desenvolvedor Full Stack, Ponto a Ponto', jobDate: 'Abril de 2026 até hoje',
    jobText: 'Desenvolvo e mantenho aplicações web de ponta a ponta: interfaces, APIs REST, bancos relacionais, controle de acesso por perfil e integrações que automatizam a rotina.',
    degree: 'Engenharia de Software, Unisenac Pelotas', degreeDate: 'Bacharelado, conclusão prevista para junho de 2028',
    languages: 'Português (nativo) e inglês (intermediário, conversação).',
  },
}

export const facts: { label: Text; text: Text }[] = [
  { label: { en: 'Now', pt: 'Agora' }, text: { en: 'Full Stack Developer at Ponto a Ponto, building web apps, APIs and business automation.', pt: 'Desenvolvedor Full Stack na Ponto a Ponto, criando aplicações web, APIs e automações.' } },
  { label: { en: 'Latest build', pt: 'Projeto recente' }, text: { en: 'Project Outbreak, a zombie extraction shooter for Android, now in closed testing.', pt: 'Project Outbreak, um jogo de tiro e extração com zumbis para Android, em teste fechado.' } },
  { label: { en: 'Availability', pt: 'Disponibilidade' }, text: { en: 'Open to remote roles worldwide, based in Brazil (GMT‑3).', pt: 'Aberto a vagas remotas no Brasil e no exterior (GMT‑3).' } },
]

export const links = [
  { icon: 'github', name: 'GitHub', detail: 'DiulioAires', href: 'https://github.com/DiulioAires' },
  { icon: 'linkedin', name: 'LinkedIn', detail: 'diulioaires', href: 'https://www.linkedin.com/in/diulioaires/' },
  { icon: 'mail', name: 'Email', detail: 'diulioaires@outlook.com', href: 'mailto:diulioaires@outlook.com' },
] as const

export const clientWork: Project[] = [
  {
    name: { en: 'Ponto a Ponto service desk', pt: 'Central de Atendimento Ponto a Ponto' }, image: '/suporte-pap.jpg', kind: 'shot',
    alt: { en: 'Sign-in page of the Ponto a Ponto service desk', pt: 'Tela de login da Central de Atendimento Ponto a Ponto' },
    text: { en: 'A service desk that brings support requests and the team’s routine into one place, with email or Zoho sign-in.', pt: 'Central que reúne os atendimentos e organiza a rotina da equipe, com acesso por email ou Zoho.' },
    stack: 'Next.js, React',
  },
  {
    name: { en: 'Planfer support portal', pt: 'Suporte Planfer' }, image: '/suporte-planfer.jpg', kind: 'shot',
    alt: { en: 'Sign-in page of the Planfer support portal', pt: 'Tela de login do Suporte Planfer' },
    text: { en: 'An internal portal where an agribusiness opens tickets for IT, HR, finance, facilities, fleet, field and purchasing.', pt: 'Portal interno de uma empresa do agro para abrir chamados de TI, RH, Financeiro, Facilities, Frota, Campo e Compras.' },
    stack: 'Next.js, React',
  },
]

export const projects: Project[] = [
  {
    name: same('Project Outbreak'), image: '/project-outbreak.jpg', kind: 'shot', featured: true, alt: { en: 'Project Outbreak cover art with a voxel zombie in the rain', pt: 'Arte do Project Outbreak com um zumbi em voxel na chuva' },
    text: { en: 'A top-down zombie extraction shooter for Android with a voxel look: raid the city, loot, get out alive and upgrade your hideout. Now in closed testing on Google Play.', pt: 'Jogo de tiro e extração com zumbis para Android, visto de cima e em voxel: entre na cidade, vasculhe, saia vivo e melhore seu abrigo. Em teste fechado na Google Play.' },
    stack: 'Godot, GDScript, Blender, Android',
  },
  {
    name: same('Markdex'), image: '/markdex.png', kind: 'logo', alt: { en: 'Markdex logo', pt: 'Logo do Markdex' },
    text: { en: 'An offline-first desktop app for Markdown projects, with tabbed editing, live preview, a command palette and autosave. Built with friends.', pt: 'Aplicativo desktop offline para projetos em Markdown, com abas, prévia ao vivo, paleta de comandos e salvamento automático. Feito com amigos.' },
    stack: 'Tauri, React, TypeScript, Vitest', href: 'https://github.com/DiulioAires/markdex',
  },
  {
    name: same('tok.io'), image: '/tokio.png', kind: 'screen', alt: { en: 'tok.io widget showing remaining usage limits', pt: 'Widget tok.io mostrando os limites de uso restantes' },
    text: { en: 'A Windows widget that shows how much of your AI coding limits remains, with large, compact and lock screen modes.', pt: 'Widget para Windows que mostra quanto resta dos seus limites de IA, nos modos grande, compacto e tela de bloqueio.' },
    stack: 'Rust, Tauri, React, TypeScript', href: 'https://github.com/DiulioAires/tok.io',
  },
  {
    name: same('Barbershop'),
    text: { en: 'A full-stack booking app with user sign-in, services and appointments stored in PostgreSQL.', pt: 'Aplicação full stack de agendamento, com login, serviços e horários salvos em PostgreSQL.' },
    stack: 'Next.js, Prisma, PostgreSQL, Tailwind CSS', href: 'https://github.com/DiulioAires/Barbershop',
  },
  {
    name: same('Quick Loot PZ'),
    text: { en: 'A quick-looting mod for Project Zomboid in 3D, in beta on the Steam Workshop.', pt: 'Mod de coleta rápida para Project Zomboid em 3D, em beta na Steam Workshop.' },
    stack: 'Lua, Java', href: 'https://github.com/DiulioAires/quickloot-pz3d',
  },
]

export const skills: [Text, string][] = [
  [same('Frontend'), 'TypeScript, React, Next.js, Tailwind CSS, shadcn/ui'],
  [same('Backend'), 'Node.js, Express.js, REST APIs, Prisma, Zod, Python'],
  [{ en: 'Data', pt: 'Dados' }, 'PostgreSQL, MySQL, Neon'],
  [same('Desktop'), 'Rust, Tauri, WebView2'],
  [{ en: 'Infrastructure', pt: 'Infraestrutura' }, 'Docker, GitHub Actions, Cloudflare, Linux, Proxmox'],
  [{ en: 'Testing', pt: 'Testes' }, 'Vitest, Testing Library, Postman'],
]
