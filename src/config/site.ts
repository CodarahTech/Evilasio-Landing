export interface SiteEnv {
  VITE_SITE_URL?: string;
  VITE_INDEXAR?: string | boolean;
}

export interface SiteConfig {
  siteUrl: string;
  indexar: boolean;
}

export const SITE_TITLE = 'Raimundo Evilásio Lima dos Santos · Advogado · OAB/AC 7374';
export const SITE_DESCRIPTION =
  'Atendimento presencial mediante agendamento ou online em Direito de Família e Sucessões, Direito Previdenciário e Direito do Consumidor.';

export function resolveSiteConfig(env: SiteEnv): SiteConfig {
  const rawUrl = env.VITE_SITE_URL;
  const rawIndexar = env.VITE_INDEXAR;
  const siteUrl =
    typeof rawUrl === 'string' && rawUrl.trim().length > 0
      ? rawUrl.trim().replace(/\/+$/, '')
      : 'https://evilasio.codaratech.com.br';
  const indexar = rawIndexar === 'true' || rawIndexar === true;
  return { siteUrl, indexar };
}

const metaEnv = ((import.meta as { env?: SiteEnv }).env ?? {}) as SiteEnv;
const current = resolveSiteConfig(metaEnv);

export const SITE_URL = current.siteUrl;
export const INDEXAR = current.indexar;
