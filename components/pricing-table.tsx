import {getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/button';
import {planWhatsappHref, subscriptionPlans, type PlanLang} from '@/lib/plans';

export async function PricingTable({locale}: {locale: string}) {
  const t = await getTranslations({locale, namespace: 'Pricing'});
  const lang: PlanLang = locale === 'en' ? 'en' : 'es';

  return (
    <div className="consulting-plan-grid">
      {subscriptionPlans.map((plan) => (
        <article className="consulting-plan consulting-plan-light" key={plan.id}>
          <span className="consulting-number">{plan.name[lang]}</span>
          <strong>
            USD {plan.priceUsd}
            <span className="consulting-plan-period">{t('perMonth')}</span>
          </strong>
          <p>{plan.summary[lang]}</p>
          <ul>
            {plan.items[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-6">
            <Button asChild className="w-full">
              <a href={planWhatsappHref(plan, lang)} target="_blank" rel="noreferrer">
                {plan.cta[lang]}
              </a>
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
