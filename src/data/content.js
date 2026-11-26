import onering from '../assets/projects/onering.webp'
import silverblade from '../assets/projects/silverblade.webp'
import soundwave from '../assets/projects/soundwave.webp'
import danca from '../assets/projects/danca.webp'
import mainli from '../assets/projects/mainli.webp'
import projeto3d from '../assets/projects/projeto3d.webp'
import sakura from '../assets/projects/sakura.webp'
import serdigital from '../assets/projects/serdigital.webp'
import mount from '../assets/projects/mount.webp'

export const links = {
  github: 'https://github.com/PauloDiney',
  linkedin: 'https://www.linkedin.com/in/paulodiney/',
  instagram: 'https://www.instagram.com/paulodiney/',
  whatsapp: 'https://wa.me/5518981104236',
  whatsappNumber: '5518981104236',
  email: 'paulo19martin@gmail.com',
  cv: '/docs/curriculo-paulo-diney.docx',
}

export const sections = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'contato', label: 'Contato' },
]

export const projects = [
  {
    title: 'O Um Anel',
    kicker: 'Landing page cinematográfica',
    description:
      'Uma jornada pela Terra-média em que o scroll é a linha do tempo de um filme: os quadros avançam e voltam com a rolagem, com trilha horizontal de regiões e mapa 3D.',
    image: onering,
    tags: ['React', 'TypeScript', 'GSAP', 'WebGL'],
    github: 'https://github.com/PauloDiney/OneRingLandingPage',
    demo: 'https://onering-zeta.vercel.app/',
    year: '2026',
    featured: true,
  },
  {
    title: 'The Silver Blade',
    kicker: 'Página de produto premium',
    description:
      'Vitrine da espada de prata inspirada em Geralt de Rívia: vídeo guiado pelo scroll, detalhes da lâmina, especificações e modelo 3D interativo.',
    image: silverblade,
    tags: ['React', 'Model Viewer', 'Scroll Video', '3D'],
    github: 'https://github.com/PauloDiney/TheWticherSword',
    demo: 'https://thewtichersword.vercel.app/',
    year: '2026',
    featured: true,
  },
  {
    title: 'Soundwave',
    kicker: 'Dossiê 3D interativo',
    description:
      'Ficha técnica do Soundwave com modelo 3D em Three.js, animações de entrada com GSAP e uma estética de terminal de transmissão.',
    image: soundwave,
    tags: ['Three.js', 'GSAP', 'Vite', 'GLB'],
    github: 'https://github.com/PauloDiney/SoundWave-3D-Site',
    demo: 'https://sound-wave-3-d-site.vercel.app/',
    year: '2026',
    featured: true,
  },
  {
    title: 'Projeto 3D',
    kicker: 'Experiência imersiva',
    description: 'Experiência em 3D com tecnologias modernas e um design focado em imersão.',
    image: projeto3d,
    tags: ['React', 'Three.js', 'Tailwind'],
    github: 'https://github.com/PauloDiney/Projeto-3D',
    demo: 'https://3dproje.netlify.app/',
    year: '2025',
  },
  {
    title: 'Dança Studio',
    kicker: 'Website institucional',
    description: 'Website para estúdio de dança com design elegante e animações suaves.',
    image: danca,
    tags: ['React', 'CSS', 'Animação'],
    github: 'https://github.com/PauloDiney/Danca',
    demo: 'https://dancacla.netlify.app/',
    year: '2025',
  },
  {
    title: 'Sakura',
    kicker: 'Restaurante japonês',
    description: 'Interface temática inspirada na cultura japonesa e na sua culinária.',
    image: sakura,
    tags: ['UI/UX', 'CSS', 'Design'],
    github: 'https://github.com/PauloDiney/Sakura',
    demo: 'https://sakurajapanese.netlify.app/',
    year: '2025',
  },
  {
    title: 'Mount Land',
    kicker: 'Turismo de aventura',
    description: 'Site de turismo com foco em montanhas e trilhas.',
    image: mount,
    tags: ['HTML', 'CSS', 'Responsivo'],
    github: 'https://github.com/PauloDiney/Mount',
    demo: 'https://mountland.netlify.app/',
    year: '2024',
  },
  {
    title: 'SerDigital',
    kicker: 'Transformação digital',
    description: 'Solução digital para empresas com foco em transformação digital.',
    image: serdigital,
    tags: ['HTML semântico', 'CSS', 'Responsivo'],
    github: 'https://github.com/PauloDiney/SerDigital',
    demo: 'https://serdigitall.netlify.app/',
    year: '2024',
  },
  {
    title: 'MA.INLINE',
    kicker: 'Plataforma digital',
    description: 'Plataforma interativa com interface responsiva e experiência otimizada.',
    image: mainli,
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/PauloDiney/MA.INLINE',
    demo: 'https://mainli.netlify.app/',
    year: '2024',
  },
]

export const skills = [
  { name: 'HTML5', level: 'Avançado', value: 90 },
  { name: 'CSS3', level: 'Avançado', value: 90 },
  { name: 'JavaScript', level: 'Intermediário+', value: 75 },
  { name: 'React', level: 'Intermediário+', value: 75 },
  { name: 'GSAP', level: 'Intermediário+', value: 72 },
  { name: 'Three.js', level: 'Intermediário', value: 60 },
  { name: 'Figma', level: 'Intermediário+', value: 78 },
  { name: 'Git & GitHub', level: 'Intermediário+', value: 75 },
  { name: 'Bootstrap', level: 'Avançado', value: 85 },
  { name: 'PHP', level: 'Intermediário', value: 55 },
  { name: 'Laravel', level: 'Intermediário', value: 55 },
]

export const education = [
  { period: '2024 — Atual', title: 'Análise e Desenvolvimento de Sistemas', place: 'FATEC Presidente Prudente' },
  { period: '2021 — 2023', title: 'Técnico em Desenvolvimento de Sistemas', place: 'ETEC Prof. Dr. Antônio Eufrásio de Toledo' },
]

export const experience = [
  { period: '2024 — Atual', title: 'Estagiário em Assistência Técnica', place: 'Tanca Automação Comercial' },
  { period: 'Prêmio', title: '1º lugar no V SIPEC', place: 'Importação de questões com imagens via Excel' },
]

export const extras = [
  { label: 'Inglês', value: 'Intermediário a avançado' },
  { label: 'Do Figma ao código', value: 'Udemy · 94,5 h' },
  { label: 'Google Cloud (IA e serviços)', value: 'Senai · 2022' },
]
