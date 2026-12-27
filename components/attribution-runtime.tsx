'use client';

import {useEffect} from 'react';
import {persistIncomingUtms, trackCtaEvent, type CtaEventName} from '@/lib/attribution';

const CTA_EVENTS = new Set<CtaEventName>(['cta_whatsapp_click', 'cta_plan_click', 'form_submit']);

function isCtaEventName(value: string | null): value is CtaEventName {
  return value !== null && CTA_EVENTS.has(value as CtaEventName);
}

export function AttributionRuntime() {
  useEffect(() => {
    persistIncomingUtms();

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest<HTMLElement>('[data-aip-event]');
      if (!trigger) return;

      const eventName = trigger.getAttribute('data-aip-event');
      const placement = trigger.getAttribute('data-aip-placement');
      if (!isCtaEventName(eventName) || !placement) return;

      const href =
        trigger instanceof HTMLAnchorElement
          ? trigger.href
          : trigger.getAttribute('href') ?? undefined;

      trackCtaEvent(eventName, {
        placement,
        href,
        plan: trigger.getAttribute('data-aip-plan') ?? undefined,
      });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
