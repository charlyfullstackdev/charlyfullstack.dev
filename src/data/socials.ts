export type SocialIconKey =
  | 'code'
  | 'globe'
  | 'newspaper'
  | 'book-open'
  | 'briefcase'
  | 'message-square'
  | 'send'
  | 'messages-square'
  | 'terminal'
  | 'at-sign'
  | 'cloud'
  | 'share-2'
  | 'play-circle'
  | 'radio'
  | 'camera'
  | 'film'
  | 'video';

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  ariaLabel: string;
  icon: SocialIconKey;
}

export interface SocialCategory {
  id: string;
  title: string;
  description: string;
  links: SocialLink[];
}

export const socialCategories: SocialCategory[] = [
  {
    id: 'codigo-publicaciones',
    title: 'Código, Desarrollo y Publicaciones',
    description: 'Repositorios públicos, documentación técnica, curaduría y artículos de ingeniería.',
    links: [
      {
        name: 'GitHub',
        handle: '@charlyfullstackdev',
        url: 'https://github.com/charlyfullstackdev',
        ariaLabel: 'Visitar perfil de GitHub de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'code',
      },
      {
        name: 'GitHub Pages',
        handle: 'charlyfullstackdev.github.io',
        url: 'https://charlyfullstackdev.github.io',
        ariaLabel: 'Visitar sitio en GitHub Pages de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'globe',
      },
      {
        name: 'daily.dev',
        handle: '@charlyfullstack',
        url: 'https://daily.dev/charlyfullstack',
        ariaLabel: 'Visitar perfil de daily.dev de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'newspaper',
      },
      {
        name: 'Blog (Blogger)',
        handle: 'charlyfullstack.blogspot.com',
        url: 'https://charlyfullstack.blogspot.com',
        ariaLabel: 'Leer el blog técnico de charlyfullstack.dev en Blogger (se abre en una nueva pestaña)',
        icon: 'book-open',
      },
    ],
  },
  {
    id: 'profesional-comunidad',
    title: 'Perfil Profesional y Comunidad',
    description: 'Trayectoria verificable, contacto directo y conversaciones técnicas en tiempo real.',
    links: [
      {
        name: 'LinkedIn',
        handle: '/in/charlyfullstackdev',
        url: 'https://linkedin.com/in/charlyfullstackdev',
        ariaLabel: 'Conectar en LinkedIn con Carlos Andrés Rodríguez Ruiz (se abre en una nueva pestaña)',
        icon: 'briefcase',
      },
      {
        name: 'Discord',
        handle: 'Comunidad & DM',
        url: 'https://discord.com/users/1515750751425790003',
        ariaLabel: 'Conectar en Discord con charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'message-square',
      },
      {
        name: 'Telegram',
        handle: '@charlyfullstackdev',
        url: 'https://t.me/charlyfullstackdev',
        ariaLabel: 'Escribir por Telegram a charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'send',
      },
      {
        name: 'Reddit',
        handle: 'u/charlyfullstackdev',
        url: 'https://reddit.com/user/charlyfullstackdev',
        ariaLabel: 'Visitar perfil de Reddit de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'messages-square',
      },
    ],
  },
  {
    id: 'microblogging-redes-abiertas',
    title: 'Microblogging y Redes Abiertas',
    description: 'Notas rápidas de arquitectura, bitácoras de despliegue y ecosistema fediverso.',
    links: [
      {
        name: 'X (Twitter)',
        handle: '@charlyfullstack',
        url: 'https://x.com/charlyfullstack',
        ariaLabel: 'Seguir a charlyfullstack.dev en X / Twitter (se abre en una nueva pestaña)',
        icon: 'terminal',
      },
      {
        name: 'Threads',
        handle: '@charlyfullstackdev',
        url: 'https://threads.com/charlyfullstackdev',
        ariaLabel: 'Seguir a charlyfullstack.dev en Threads (se abre en una nueva pestaña)',
        icon: 'at-sign',
      },
      {
        name: 'Bluesky',
        handle: '@charlyfullstack.bsky.social',
        url: 'https://bsky.app/profile/charlyfullstack.bsky.social',
        ariaLabel: 'Seguir a charlyfullstack.dev en Bluesky (se abre en una nueva pestaña)',
        icon: 'cloud',
      },
      {
        name: 'Mastodon',
        handle: '@charlyfullstackdev',
        url: 'https://mastodon.social/@charlyfullstackdev',
        ariaLabel: 'Seguir a charlyfullstack.dev en Mastodon (se abre en una nueva pestaña)',
        icon: 'share-2',
      },
    ],
  },
  {
    id: 'audiovisual-streaming',
    title: 'Contenido Audiovisual y Streaming',
    description: 'Código en vivo, demostraciones de arquitectura y divulgación tecnológica práctica.',
    links: [
      {
        name: 'YouTube',
        handle: '@charlyfullstackdev',
        url: 'https://youtube.com/@charlyfullstackdev',
        ariaLabel: 'Suscribirse al canal de YouTube de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'play-circle',
      },
      {
        name: 'Twitch',
        handle: 'twitch.tv/charlyfullstackdev',
        url: 'https://twitch.tv/charlyfullstackdev',
        ariaLabel: 'Ver transmisiones en Twitch de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'radio',
      },
      {
        name: 'Instagram',
        handle: '@charlyfullstackdev',
        url: 'https://instagram.com/charlyfullstackdev',
        ariaLabel: 'Seguir a charlyfullstack.dev en Instagram (se abre en una nueva pestaña)',
        icon: 'camera',
      },
      {
        name: 'TikTok',
        handle: '@charlyfullstackdev',
        url: 'https://tiktok.com/@charlyfullstackdev',
        ariaLabel: 'Ver videos cortos en TikTok de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'film',
      },
      {
        name: 'Vimeo',
        handle: 'vimeo.com/charlyfullstack',
        url: 'https://vimeo.com/charlyfullstack',
        ariaLabel: 'Ver catálogo audiovisual en Vimeo de charlyfullstack.dev (se abre en una nueva pestaña)',
        icon: 'video',
      },
    ],
  },
];

export const allSocialUrls: string[] = socialCategories.flatMap((category) =>
  category.links.map((link) => link.url)
);
