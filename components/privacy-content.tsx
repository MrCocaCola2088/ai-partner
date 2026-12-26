import {Link} from '@/i18n/navigation';
import {siteConfig} from '@/lib/site';

export function PrivacyContent({locale}: {locale: string}) {
  const es = locale !== 'en';

  return (
    <main className="mx-auto max-w-3xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
      <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">{es ? 'Legal' : 'Legal'}</p>
      <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white md:text-5xl">
        {es ? 'Política de privacidad' : 'Privacy policy'}
      </h1>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
        {es ? 'Última actualización: 20 de diciembre de 2026' : 'Last updated: 20 December 2026'}
      </p>
      <div className="mt-8 space-y-8 text-base leading-8 text-slate-600 dark:text-slate-300">
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'Quiénes somos' : 'Who we are'}
          </h2>
          <p className="mt-3">
            {es
              ? `AI Partner es una empresa unipersonal registrada en Santa Cruz, Bolivia, con NIT ${siteConfig.nit}. El responsable de este sitio es ${siteConfig.founderName}. Podés escribirnos a ${siteConfig.email} o por WhatsApp al ${siteConfig.phoneDisplay}.`
              : `AI Partner is a sole proprietorship registered in Santa Cruz, Bolivia, NIT ${siteConfig.nit}. The person responsible for this site is ${siteConfig.founderName}. You can write to ${siteConfig.email} or message WhatsApp at ${siteConfig.phoneDisplay}.`}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'Qué datos tratamos' : 'What data we process'}
          </h2>
          <p className="mt-3">
            {es
              ? 'Este sitio es una página estática. No pedimos una cuenta ni un pago en la web. Tratamos datos solo cuando vos nos los mandás o cuando el navegador guarda una preferencia local.'
              : 'This site is a static website. We do not ask you to create an account or pay on the web. We process data only when you send it to us, or when the browser stores a local preference.'}
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              {es
                ? 'Formulario de contacto de la página de inicio: correo, teléfono, tema y, si lo escribís, un mensaje. El envío llega a nuestro correo a través de FormSubmit.'
                : 'Homepage contact form: email, phone, topic and, if you write one, a message. The submission reaches our email through FormSubmit.'}
            </li>
            <li>
              {es
                ? 'Formulario de diagnóstico: nombre, empresa, celular, correo y lo que necesitás que haga el agente. Ese formulario abre WhatsApp con el texto; no lo guardamos en un servidor propio.'
                : 'Diagnosis form: name, company, mobile number, email and what you need the agent to do. That form opens WhatsApp with the text; we do not store it on our own server.'}
            </li>
            <li>
              {es
                ? 'Conversaciones de WhatsApp, correo o llamada que inicies con nosotros, incluido el número y el contenido del mensaje.'
                : 'WhatsApp, email or call conversations you start with us, including the number and the message content.'}
            </li>
            <li>
              {es
                ? 'Preferencias en el navegador: idioma elegido y si aceptaste el aviso de cookies, guardados en localStorage.'
                : 'Browser preferences: the language you chose and whether you accepted the cookie notice, stored in localStorage.'}
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'Para qué los usamos' : 'Why we use them'}
          </h2>
          <p className="mt-3">
            {es
              ? 'Usamos esos datos para responder tu consulta, mostrarte cómo funcionaría un agente de WhatsApp en tu negocio, prestar el servicio si contratás un plan y cumplir obligaciones legales. No vendemos datos personales ni los usamos para armar perfiles publicitarios propios.'
              : 'We use that data to answer your inquiry, show how a WhatsApp agent would work in your business, deliver the service if you subscribe to a plan, and meet legal duties. We do not sell personal data or use it to build our own advertising profiles.'}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'WhatsApp, Meta y anuncios' : 'WhatsApp, Meta and ads'}
          </h2>
          <p className="mt-3">
            {es
              ? 'Los botones de WhatsApp abren wa.me con el número publicado en este sitio. Si nos escribís, Meta Platforms trata el mensaje según sus propias condiciones. Si llegaste desde un anuncio de clic a WhatsApp, Meta puede asociar ese clic con la conversación. Esta política cubre lo que ocurre en ai-partner.website; el tratamiento dentro de WhatsApp lo rige Meta.'
              : 'WhatsApp buttons open wa.me with the number published on this site. If you message us, Meta Platforms processes the message under its own terms. If you arrived from a click-to-WhatsApp ad, Meta may associate that click with the conversation. This policy covers what happens on ai-partner.website; processing inside WhatsApp is governed by Meta.'}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'Cookies y servicios de terceros' : 'Cookies and third-party services'}
          </h2>
          <p className="mt-3">
            {es
              ? 'El sitio no instala un píxel de analítica propio. Si llegás con parámetros de campaña (utm_source, utm_medium o utm_campaign), el navegador los guarda en sessionStorage durante esa visita para asociarlos a clics de WhatsApp, planes o formularios. Esos datos no se envían a un servidor propio. GitHub Pages aloja los archivos y puede registrar datos técnicos habituales de un servidor web, como la dirección IP y el navegador. FormSubmit recibe el formulario de contacto para reenviarlo a nuestro correo. Si elegís un idioma distinto de español o inglés, cargamos Google Translate, que puede guardar la cookie googtrans. Esos proveedores tratan datos según sus políticas.'
              : 'The site does not install its own analytics pixel. If you arrive with campaign parameters (utm_source, utm_medium or utm_campaign), the browser stores them in sessionStorage for that visit so they can be associated with WhatsApp, plan or form clicks. That data is not sent to our own server. GitHub Pages hosts the files and may log ordinary web-server data such as IP address and browser. FormSubmit receives the contact form so it can forward it to our email. If you choose a language other than Spanish or English, we load Google Translate, which may store the googtrans cookie. Those providers process data under their own policies.'}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'Cuánto tiempo los conservamos' : 'How long we keep them'}
          </h2>
          <p className="mt-3">
            {es
              ? 'Conservamos consultas y conversaciones el tiempo necesario para responderte y, si hay un contrato, mientras dure el servicio y el plazo legal aplicable. Las preferencias del navegador quedan hasta que las borres. Si cancelás un plan, devolvemos y eliminamos los datos del negocio y de sus clientes que hayamos usado para configurar el agente, salvo lo que debamos guardar por ley.'
              : 'We keep inquiries and conversations for as long as needed to reply and, if there is a contract, for the life of the service and any applicable legal period. Browser preferences stay until you delete them. If you cancel a plan, we return and delete the business and customer data we used to configure the agent, except what the law requires us to keep.'}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'Tus derechos' : 'Your rights'}
          </h2>
          <p className="mt-3">
            {es
              ? `Podés pedir acceso, corrección, actualización o eliminación de tus datos, y oponerte a un uso que no sea necesario para responderte. Escribinos a ${siteConfig.email} o por WhatsApp al ${siteConfig.phoneDisplay}. También podés borrar las preferencias locales desde la configuración del navegador.`
              : `You can ask to access, correct, update or delete your data, and object to a use that is not needed to answer you. Write to ${siteConfig.email} or WhatsApp ${siteConfig.phoneDisplay}. You can also clear local preferences in your browser settings.`}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            {es ? 'Cambios' : 'Changes'}
          </h2>
          <p className="mt-3">
            {es
              ? 'Si esta política cambia, publicaremos la nueva versión en esta página con la fecha de actualización.'
              : 'If this policy changes, we will publish the new version on this page with the updated date.'}
          </p>
          <p className="mt-4">
            <Link className="text-cyan-200 underline" href="/">
              {es ? 'Volver al inicio' : 'Back to home'}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
