export type AppEdition = 'flex' | 'one';

const rawEdition = (import.meta.env.VITE_EDITION || 'flex').toLowerCase().trim();

export const APP_EDITION: AppEdition = rawEdition === 'one' ? 'one' : 'flex';
export const IS_ONE_EDITION = APP_EDITION === 'one';
export const IS_FLEX_EDITION = APP_EDITION === 'flex';

export const APP_VERSION: string = import.meta.env.VITE_APP_VERSION || '1.0.0';

// PIN interno de Agencia Red Lion para acceder a /admin en edición ONE (pago único)
export const AGENCY_PIN: string = (import.meta.env.VITE_AGENCY_PIN || '7510').trim();

export const EDITION_META = {
  flex: {
    code: 'FLEX',
    name: 'MenuSync FLEX',
    tagline: 'Suscripción (Mensual / Trimestral / Semestral)',
    badgeColor: 'emerald',
    description:
      'El cliente administra precios, agotados (86), videos y ofertas desde su panel. Cambios de diseño o mayores se facturan aparte.',
  },
  one: {
    code: 'ONE',
    name: 'MenuSync ONE',
    tagline: 'Pago Único (Cartelera Fija)',
    badgeColor: 'amber',
    description:
      'Menú digital en modo cartelera fija para el cliente. Panel administrativo protegido con PIN de Agencia Red Lion; cada modificación se factura.',
  },
}[APP_EDITION];
