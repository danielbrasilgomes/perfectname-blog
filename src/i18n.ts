export const LOCALES = ['en', 'pt', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export type Tag = 'business' | 'baby' | 'usernames' | 'passwords' | 'projects';

export const HTML_LANG: Record<Locale, string> = { en: 'en', pt: 'pt-BR', es: 'es' };
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR', es: 'es_ES' };
export const LOCALE_LABEL: Record<Locale, string> = { en: 'EN', pt: 'PT', es: 'ES' };

export const MAIN_SITE = 'https://perfectname.net';

export function homePath(locale: Locale): string {
  return locale === 'en' ? '/' : `/${locale}/`;
}

export function postPath(locale: Locale, slug: string): string {
  return `${homePath(locale)}${slug}/`;
}

/** Splits a collection id like "pt/unique-baby-names" into locale and slug. */
export function splitId(id: string): { locale: Locale; slug: string } {
  const [locale, ...rest] = id.split('/');
  if (!LOCALES.includes(locale as Locale) || rest.length === 0) {
    throw new Error(`Post "${id}" must live in src/content/posts/<${LOCALES.join('|')}>/`);
  }
  return { locale: locale as Locale, slug: rest.join('/') };
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(HTML_LANG[locale], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

const EN = {
    siteTitle: 'PerfectName Blog',
    metaTitle: 'Naming Guides & Tips | PerfectName Blog',
    metaDescription: 'Practical guides on business names, baby names, usernames, passwords and project names — from the PerfectName team.',
    eyebrow: 'PerfectName Blog',
    heroTitle: 'Guides & articles',
    heroText: 'Practical advice on naming, security and building a brand — from the PerfectName team.',
    all: 'All',
    filterLabel: 'Filter articles by topic',
    minRead: '{n} min read',
    readArticle: 'Read article →',
    faqTitle: 'Frequently asked questions',
    related: 'More from the blog',
    backToBlog: '← All articles',
    tryFree: 'Try PerfectName free',
    ctaFallbackTitle: 'Find your perfect name',
    ctaFallbackText: 'Business, baby, project and username ideas in seconds — free, no account needed.',
    ctaFallbackLabel: 'Open PerfectName',
    language: 'Language',
    skip: 'Skip to content',
    about: 'About',
    contact: 'Contact',
    terms: 'Terms',
    privacy: 'Privacy',
    notFoundTitle: 'Page not found',
    notFoundText: "This page doesn't exist or has moved.",
    tags: { business: 'Business Names', baby: 'Baby Names', usernames: 'Usernames', passwords: 'Passwords', projects: 'Project Names' } as Record<Tag, string>,
};

export type UIStrings = typeof EN;

const UI: Record<Locale, UIStrings> = {
  en: EN,
  pt: {
    siteTitle: 'Blog PerfectName',
    metaTitle: 'Guias e dicas de nomes | Blog PerfectName',
    metaDescription: 'Guias práticos sobre nomes de empresa, nomes de bebê, nomes de usuário, senhas e nomes de projeto — do time PerfectName.',
    eyebrow: 'Blog PerfectName',
    heroTitle: 'Guias e artigos',
    heroText: 'Dicas práticas sobre nomes, segurança e construção de marca — do time PerfectName.',
    all: 'Todos',
    filterLabel: 'Filtrar artigos por tema',
    minRead: '{n} min de leitura',
    readArticle: 'Ler artigo →',
    faqTitle: 'Perguntas frequentes',
    related: 'Mais do blog',
    backToBlog: '← Todos os artigos',
    tryFree: 'Testar o PerfectName grátis',
    ctaFallbackTitle: 'Encontre o nome perfeito',
    ctaFallbackText: 'Ideias de nomes de empresa, bebê, projeto e usuário em segundos — grátis, sem cadastro.',
    ctaFallbackLabel: 'Abrir o PerfectName',
    language: 'Idioma',
    skip: 'Pular para o conteúdo',
    about: 'Sobre',
    contact: 'Contato',
    terms: 'Termos',
    privacy: 'Privacidade',
    notFoundTitle: 'Página não encontrada',
    notFoundText: 'Esta página não existe ou mudou de lugar.',
    tags: { business: 'Nomes de empresa', baby: 'Nomes de bebê', usernames: 'Nomes de usuário', passwords: 'Senhas', projects: 'Nomes de projeto' },
  },
  es: {
    siteTitle: 'Blog PerfectName',
    metaTitle: 'Guías y consejos de nombres | Blog PerfectName',
    metaDescription: 'Guías prácticas sobre nombres de empresa, nombres de bebé, nombres de usuario, contraseñas y nombres de proyecto — del equipo PerfectName.',
    eyebrow: 'Blog PerfectName',
    heroTitle: 'Guías y artículos',
    heroText: 'Consejos prácticos sobre nombres, seguridad y construcción de marca — del equipo PerfectName.',
    all: 'Todos',
    filterLabel: 'Filtrar artículos por tema',
    minRead: '{n} min de lectura',
    readArticle: 'Leer artículo →',
    faqTitle: 'Preguntas frecuentes',
    related: 'Más del blog',
    backToBlog: '← Todos los artículos',
    tryFree: 'Probar PerfectName gratis',
    ctaFallbackTitle: 'Encuentra el nombre perfecto',
    ctaFallbackText: 'Ideas de nombres de empresa, bebé, proyecto y usuario en segundos — gratis, sin registro.',
    ctaFallbackLabel: 'Abrir PerfectName',
    language: 'Idioma',
    skip: 'Saltar al contenido',
    about: 'Nosotros',
    contact: 'Contacto',
    terms: 'Términos',
    privacy: 'Privacidad',
    notFoundTitle: 'Página no encontrada',
    notFoundText: 'Esta página no existe o cambió de lugar.',
    tags: { business: 'Nombres de empresa', baby: 'Nombres de bebé', usernames: 'Nombres de usuario', passwords: 'Contraseñas', projects: 'Nombres de proyecto' },
  },
};

export function ui(locale: Locale): UIStrings {
  return UI[locale];
}

export function minRead(locale: Locale, n: number): string {
  return ui(locale).minRead.replace('{n}', String(n));
}

/** Tool deep links on the main site, by article topic. */
export const TOOL_BY_TAG: Record<Tag, string> = {
  business: `${MAIN_SITE}/?tool=business`,
  baby: `${MAIN_SITE}/?tool=baby`,
  usernames: `${MAIN_SITE}/?tool=username`,
  passwords: `${MAIN_SITE}/?tool=password`,
  projects: `${MAIN_SITE}/?tool=project`,
};
