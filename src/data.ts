export const facts = [
  { label: 'Now', text: 'Full Stack Developer at Ponto a Ponto, building web apps, APIs and business automation.' },
  { label: 'Latest build', text: 'tok.io, a Windows widget that tracks Codex and Claude Code usage limits.' },
  { label: 'Availability', text: 'Open to remote roles worldwide, based in Brazil (GMT‑3).' },
]

export const links = [
  { icon: 'github', name: 'GitHub', detail: 'DiulioAires', href: 'https://github.com/DiulioAires' },
  { icon: 'linkedin', name: 'LinkedIn', detail: 'diulioaires', href: 'https://www.linkedin.com/in/diulioaires/' },
  { icon: 'mail', name: 'Email', detail: 'diulioaires@outlook.com', href: 'mailto:diulioaires@outlook.com' },
] as const

export const projects = [
  { name: 'Markdex', image: '/markdex.png', alt: 'Markdex logo', kind: 'logo', text: 'An offline-first desktop app for Markdown projects, with tabbed editing, live preview, a command palette and autosave. Built with friends.', stack: 'Tauri, React, TypeScript, Vitest', href: 'https://github.com/DiulioAires/markdex' },
  { name: 'tok.io', image: '/tokio.png', alt: 'tok.io widget showing remaining usage limits', kind: 'screen', text: 'A Windows widget that shows how much of your AI coding limits remains, with large, compact and lock screen modes.', stack: 'Rust, Tauri, React, TypeScript', href: 'https://github.com/DiulioAires/tok.io' },
  { name: 'Barbershop', text: 'A full-stack booking app with user sign-in, services and appointments stored in PostgreSQL.', stack: 'Next.js, Prisma, PostgreSQL, Tailwind CSS', href: 'https://github.com/DiulioAires/Barbershop' },
  { name: 'Quick Loot PZ', text: 'A quick-looting mod for Project Zomboid in 3D, in beta on the Steam Workshop.', stack: 'Lua, Java', href: 'https://github.com/DiulioAires/quickloot-pz3d' },
]

export const skills = [
  ['Frontend', 'TypeScript, React, Next.js, Tailwind CSS, shadcn/ui'],
  ['Backend', 'Node.js, Express.js, REST APIs, Prisma, Zod, Python'],
  ['Data', 'PostgreSQL, MySQL, Neon, relational modeling'],
  ['Desktop', 'Rust, Tauri, WebView2'],
  ['Infrastructure', 'Docker, GitHub Actions, Cloudflare, Linux, Proxmox'],
  ['Testing', 'Vitest, Testing Library, Postman'],
]
