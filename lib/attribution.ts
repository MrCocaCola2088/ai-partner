export const UTM_STORAGE_KEY = 'aip-utm';

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;

export type UtmKey = (typeof UTM_KEYS)[number];

export type UtmParams = Partial<Record<UtmKey, string>>;

export type CtaEventName = 'cta_whatsapp_click' | 'cta_plan_click' | 'form_submit';

export type CtaEventDetail = {
  event: CtaEventName;
  placement: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  href?: string;
  plan?: string;
  form?: string;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function readStoredUtms(): UtmParams {
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UtmParams;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function persistIncomingUtms(search = window.location.search): UtmParams {
  const params = new URLSearchParams(search);
  const stored = readStoredUtms();
  const next: UtmParams = {...stored};
  let changed = false;

  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      next[key] = value;
      changed = true;
    }
  }

  if (changed) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore private-mode storage failures; events still fire with in-memory values.
    }
  }

  return next;
}

export function getPersistedUtms(): UtmParams {
  return readStoredUtms();
}

export function trackCtaEvent(
  event: CtaEventName,
  detail: {
    placement: string;
    href?: string;
    plan?: string;
    form?: string;
  },
): CtaEventDetail {
  const utm = getPersistedUtms();
  const payload: CtaEventDetail = {
    event,
    placement: detail.placement,
    utm_source: utm.utm_source ?? null,
    utm_medium: utm.utm_medium ?? null,
    utm_campaign: utm.utm_campaign ?? null,
    ...(detail.href ? {href: detail.href} : {}),
    ...(detail.plan ? {plan: detail.plan} : {}),
    ...(detail.form ? {form: detail.form} : {}),
  };

  window.dispatchEvent(new CustomEvent('aip:cta', {detail: payload}));

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  return payload;
}
