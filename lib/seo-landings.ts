import type {FaqItem, Localized} from '@/lib/content-types';

export type SeoLanding = {
  slug: 'socio-de-ia-bolivia' | 'ai-partner-bolivia';
  metaTitle: Localized;
  metaDescription: Localized;
  eyebrow: Localized;
  h1: Localized;
  intro: Localized[];
  sections: Array<{heading: Localized; paragraphs: Localized[]}>;
  faqs: FaqItem[];
};

export const seoLandings: SeoLanding[] = [
  {
    slug: 'socio-de-ia-bolivia',
    metaTitle: {
      es: 'Socio de IA en Bolivia | AI Partner Santa Cruz',
      en: 'AI partner in Bolivia | AI Partner Santa Cruz',
    },
    metaDescription: {
      es: 'AI Partner es tu socio de IA en Bolivia. Agentes de IA e implementación práctica desde Santa Cruz de la Sierra, con atención remota en todo el país.',
      en: 'AI Partner is your AI partner in Bolivia. Practical AI agents and implementation from Santa Cruz de la Sierra, with remote support nationwide.',
    },
    eyebrow: {
      es: 'SANTA CRUZ DE LA SIERRA · BOLIVIA',
      en: 'SANTA CRUZ DE LA SIERRA · BOLIVIA',
    },
    h1: {
      es: 'Socio de IA en Bolivia: AI Partner',
      en: 'AI partner in Bolivia: AI Partner',
    },
    intro: [
      {
            es: 'Buscar un socio de IA en Bolivia no es lo mismo que comprar una licencia y quedar solo frente a la pantalla. Un socio acompaña la decisión, deja la herramienta funcionando y sigue cerca cuando el equipo tiene dudas. AI Partner trabaja así desde Santa Cruz de la Sierra: estrategia práctica, agentes de IA e implementación para pymes.',
        en: 'Looking for an AI partner in Bolivia is not the same as buying a license and being left alone with the screen. A partner helps with the decision, leaves the tool running and stays close when the team has questions. AI Partner works that way from Santa Cruz de la Sierra: practical strategy, AI agents and implementation for small businesses that want artificial intelligence in daily work, not in a slide deck.',
      },
      {
            es: 'El servicio cubre Santa Cruz de la Sierra de forma local y el resto de Bolivia de forma remota. La conversación empieza por WhatsApp o por correo. Alcanza con contar qué vende el negocio, qué preguntas se repiten y qué sistema ya usan. Después se elige un plan publicado.',
        en: 'The service covers Santa Cruz de la Sierra locally and the rest of Bolivia remotely. The conversation starts on WhatsApp or by email. You do not need a technical brief. It is enough to say what the business sells, which questions repeat and which system you already use. From there you choose a published plan and the scope is written down.',
      },
    ],
    sections: [
      {
        heading: {
          es: 'Qué significa tener un socio de IA',
          en: 'What it means to have an AI partner',
        },
        paragraphs: [
          {
            es: 'Un socio de IA traduce una necesidad concreta a un flujo que el equipo puede sostener. En una pyme boliviana eso suele ser responder consultas, ordenar el seguimiento, dejar un CRM usable o conectar el marketing con lo que se vende. AI Partner define un primer alcance, lo implementa y deja a una persona del negocio al mando de las excepciones.',
            en: 'An AI partner turns a concrete need into a flow the team can sustain. In a Bolivian small business that is often answering inquiries, organizing follow-up, leaving a usable CRM or connecting marketing to what is actually sold. AI Partner does not promise an abstract transformation. It defines a first scope, implements it and leaves someone in the business in charge of the exceptions.',
          },
          {
            es: 'Eso incluye decir que no cuando el pedido es más grande que el problema. Si nadie actualiza precios o revisa conversaciones, conviene empezar más chico. El socio de IA ordena esa decisión.',
            en: 'That includes saying no when the request is larger than the problem. If the team still does not update prices or there is no internal owner to review conversations, it is better to start smaller. The AI partner is there to sort that decision, not to push the most expensive plan by default.',
          },
        ],
      },
      {
        heading: {
          es: 'Qué ofrece AI Partner en Bolivia',
          en: 'What AI Partner offers in Bolivia',
        },
        paragraphs: [
          {
            es: 'AI Partner combina consultoría, implementación y software de agentes. Un negocio puede empezar con un chatbot de IA y un CRM básico, pasar a un trabajo de FDE que optimiza la solución y conecta el marketing con la operación, o armar un equipo de agentes propio. El objetivo es el mismo en Santa Cruz, La Paz, Cochabamba u otra ciudad: que la IA haga una tarea real y que el equipo sepa supervisarla.',
            en: 'AI Partner combines consulting, implementation and agent software. In practice, a business can start with an AI chatbot and a basic CRM, move to FDE work that optimizes the solution and connects marketing with operations, or build its own agent team when the scope requires it. The goal is the same in Santa Cruz, La Paz, Cochabamba or another city: that AI does a real task and that the team knows how to supervise it.',
          },
          {
            es: 'La implementación usa la información que el negocio aprueba: catálogo, precios públicos, horarios y preguntas frecuentes. Si un dato no está cargado, el agente no lo inventa. Cuando hace falta una persona, se deriva.',
            en: 'Implementation uses information the business approves: catalog, public prices, hours, frequent questions and the tone it already uses with customers. If a detail is not loaded, the agent does not invent it. When the conversation needs a person, it is handed off. That rule applies equally to a shop, a clinic, a real estate agency or a repair shop.',
          },
          {
            es: 'Hay páginas por rubro y un diagnóstico para bajar el pedido a un primer flujo. El blog reúne notas sobre costos, WhatsApp y medición, sin resultados de clientes inventados. Los tres planes están en la página de precios.',
            en: 'There are also industry pages and an assessment to turn the request into a first flow. The blog gathers notes on cost, WhatsApp and measurement, without invented client results. If you want the published scope, the pricing page lists the three plans. If you prefer to talk first, the assessment is the place to describe the case.',
          },
        ],
      },
      {
        heading: {
          es: 'Santa Cruz de la Sierra y el resto del país',
          en: 'Santa Cruz de la Sierra and the rest of the country',
        },
        paragraphs: [
          {
            es: 'AI Partner es una empresa unipersonal registrada en Santa Cruz, Bolivia, con NIT 5861862012. El fundador es Eduardo Andrés Urzúa Udaeta. El trabajo local se coordina desde Santa Cruz de la Sierra. En otros departamentos, la implementación y el soporte son remotos.',
            en: 'AI Partner is a sole proprietorship registered in Santa Cruz, Bolivia, tax ID 5861862012. The founder is Eduardo Andrés Urzúa Udaeta. Local work is coordinated from Santa Cruz de la Sierra. For businesses in other departments, implementation and support are remote, by WhatsApp, email and the meetings that are needed.',
          },
          {
            es: 'La distancia no cambia el criterio: se carga la información real, se prueba antes de hablar con clientes y queda un canal humano para lo que la IA no debe resolver. El contacto publicado es +591 77056858 y el correo eduardourzua2088@gmail.com.',
            en: 'Distance does not change the criterion. The real business information is loaded, the agent is tested before it talks to customers, and a human channel is left for what AI should not solve. An AI partner in Bolivia has to speak the team’s language and respect local hours. That is why the published contact is +591 77056858 and the email is eduardourzua2088@gmail.com.',
          },
        ],
      },
      {
        heading: {
          es: 'Los tres planes publicados',
          en: 'The three published plans',
        },
        paragraphs: [
          {
            es: 'Los precios están publicados. Básico cuesta USD 300 al mes: consultoría, CRM básico para 5 usuarios y chatbot de IA. FDE cuesta USD 600: trabajo de FDE, optimización de soluciones y marketing conectado al negocio. Completo cuesta USD 1000: los planes de USD 300 y USD 600, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia.',
            en: 'Prices are published so there is not a different figure in every conversation. Basic costs USD 300 per month and includes access to consulting, a basic CRM for 5 users and an AI chatbot. FDE costs USD 600 per month and includes FDE work, solution optimization and marketing connected to the business. Full costs USD 1000 per month: it adds the USD 300 and USD 600 plans, your own agent team and cover for 30 days of vacation or sick leave.',
          },
          {
            es: 'Los montos están en dólares de referencia y se facturan en bolivianos al tipo de cambio del día. El detalle está en la página de precios. No hay un caso de éxito inventado en esta página.',
            en: 'Amounts are US dollars for reference and are billed in bolivianos at the day’s exchange rate. You can read the detail on the pricing page or write on WhatsApp if it is not clear which plan fits. There is no invented success story on this page: the next step is to look at the real scope of your business.',
          },
        ],
      },
      {
        heading: {
          es: 'Cómo empezar',
          en: 'How to start',
        },
        paragraphs: [
          {
            es: 'El primer paso es una conversación corta. Contás qué hace el negocio, quién atiende hoy a los clientes y qué te gustaría dejar de hacer a mano. Con eso se elige Básico, FDE o Completo. Después se carga la información, se configura el flujo y se prueba.',
            en: 'The first step is a short conversation. You say what the business does, who serves customers today and what you would like to stop doing by hand. With that it is possible to say whether Basic is enough or whether FDE or Full is needed. Then the information is loaded, the flow is configured and it is tested. Only then does the agent or the agent team talk to customers.',
          },
          {
            es: 'En Santa Cruz de la Sierra el arranque puede ser más cercano. En otra ciudad de Bolivia, el mismo proceso corre en remoto. El canal directo es WhatsApp al +591 77056858.',
            en: 'If you are in Santa Cruz de la Sierra, the start can be coordinated more closely. If you are in another city in Bolivia, the same process runs remotely. In both cases the direct channel is WhatsApp at +591 77056858. AI Partner, your AI partner in Bolivia, replies on that number or by email.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: {
          es: '¿Qué es un socio de IA en Bolivia?',
          en: 'What is an AI partner in Bolivia?',
        },
        answer: {
          es: 'Es quien acompaña a una empresa a elegir, implementar y sostener un uso práctico de inteligencia artificial. AI Partner hace ese trabajo desde Santa Cruz de la Sierra, con atención remota en el resto del país.',
          en: 'It is whoever helps a company choose, implement and sustain a practical use of artificial intelligence. AI Partner does that work from Santa Cruz de la Sierra, with remote support in the rest of the country.',
        },
      },
      {
        question: {
          es: '¿Atienden solo en Santa Cruz?',
          en: 'Do you only serve Santa Cruz?',
        },
        answer: {
          es: 'No. El trabajo local se coordina desde Santa Cruz de la Sierra y el resto de Bolivia se atiende de forma remota por WhatsApp, correo y reuniones.',
          en: 'No. Local work is coordinated from Santa Cruz de la Sierra and the rest of Bolivia is served remotely by WhatsApp, email and meetings.',
        },
      },
      {
        question: {
          es: '¿Cuánto cuestan los planes?',
          en: 'How much do the plans cost?',
        },
        answer: {
          es: 'Básico USD 300 al mes, FDE USD 600 y Completo USD 1000. Se facturan en bolivianos al tipo de cambio del día. El detalle está en la página de precios.',
          en: 'Basic is USD 300 per month, FDE USD 600 and Full USD 1000. They are billed in bolivianos at the day’s exchange rate. The detail is on the pricing page.',
        },
      },
      {
        question: {
          es: '¿Necesito saber de tecnología?',
          en: 'Do I need to know technology?',
        },
        answer: {
          es: 'No. Contás cómo funciona el negocio. AI Partner carga la información, configura el flujo y lo prueba. Tu equipo sigue a cargo de las excepciones.',
          en: 'No. You describe how the business works. AI Partner loads the information, configures the flow and tests it. Your team remains in charge of the exceptions.',
        },
      },
      {
        question: {
          es: '¿Cómo los contacto?',
          en: 'How do I contact you?',
        },
        answer: {
          es: 'Por WhatsApp al +591 77056858 o por correo a eduardourzua2088@gmail.com. También podés dejar tus datos en el formulario de la página de inicio o pedir un diagnóstico.',
          en: 'On WhatsApp at +591 77056858 or by email at eduardourzua2088@gmail.com. You can also leave your details on the homepage form or request an assessment.',
        },
      },
    ],
  },
  {
    slug: 'ai-partner-bolivia',
    metaTitle: {
      es: 'AI Partner Bolivia | Socio de IA en Santa Cruz',
      en: 'AI Partner Bolivia | AI partner in Santa Cruz',
    },
    metaDescription: {
      es: 'AI Partner Bolivia: socio de IA en Santa Cruz de la Sierra. Agentes de IA, implementación y planes de USD 300, 600 y 1000 para pymes.',
      en: 'AI Partner Bolivia: AI partner in Santa Cruz de la Sierra. AI agents, implementation and USD 300, 600 and 1000 plans for small businesses.',
    },
    eyebrow: {
      es: 'AI PARTNER · BOLIVIA',
      en: 'AI PARTNER · BOLIVIA',
    },
    h1: {
      es: 'AI Partner Bolivia',
      en: 'AI Partner Bolivia',
    },
    intro: [
      {
        es: 'AI Partner Bolivia es el nombre con el que muchas pymes buscan a este equipo: un socio de IA con base en Santa Cruz de la Sierra que implementa agentes y deja el trabajo andando. No es un marketplace de herramientas ni un curso. Es un servicio local, con precios publicados, para negocios que quieren usar inteligencia artificial en consultas, seguimiento y operación diaria.',
        en: 'AI Partner Bolivia is the name many small businesses use to look for this team: an AI partner based in Santa Cruz de la Sierra that implements agents and leaves the work running. It is not a tool marketplace or a course. It is a local service, with published prices, for businesses that want to use artificial intelligence in inquiries, follow-up and daily operations.',
      },
      {
        es: 'La empresa es unipersonal, registrada en Santa Cruz, Bolivia, NIT 5861862012. El fundador es Eduardo Andrés Urzúa Udaeta. El contacto público es WhatsApp +591 77056858 y el correo eduardourzua2088@gmail.com. Desde ahí se atiende Santa Cruz de forma local y el resto del país de forma remota.',
        en: 'The company is a sole proprietorship registered in Santa Cruz, Bolivia, tax ID 5861862012. The founder is Eduardo Andrés Urzúa Udaeta. The public contact is WhatsApp +591 77056858 and the email eduardourzua2088@gmail.com. From there Santa Cruz is served locally and the rest of the country remotely.',
      },
    ],
    sections: [
      {
        heading: {
          es: 'Para quién es AI Partner',
          en: 'Who AI Partner is for',
        },
        paragraphs: [
          {
            es: 'AI Partner está pensado para pymes de Bolivia que ya sienten el costo de responder tarde, cotizar a mano o perder el seguimiento. Comercios, clínicas, inmobiliarias, ferreterías, restaurantes, talleres, salones y academias tienen páginas propias en este sitio porque cada rubro repite preguntas distintas. El punto en común es el mismo: el equipo no da abasto y una herramienta sola, sin implementación, suele quedar a medias.',
            en: 'AI Partner is built for small businesses in Bolivia that already feel the cost of answering late, quoting by hand or losing follow-up. Shops, clinics, real estate agencies, hardware stores, restaurants, workshops, salons and academies have their own pages on this site because each industry repeats different questions. The common point is the same: the team cannot keep up, and a tool alone, without implementation, usually stays half-finished.',
          },
          {
            es: 'También sirve para quien todavía no quiere un agente y sí quiere ordenar la decisión. La consultoría del plan Básico existe para eso: mirar el proceso, elegir un primer alcance y no comprar de más. Si el negocio ya sabe que necesita implementación más cercana, el plan FDE cubre ese trabajo. Si hace falta un equipo de agentes propio y cobertura cuando falta gente, el plan Completo es el techo publicado.',
            en: 'It also helps someone who does not want an agent yet and does want to sort the decision. Consulting on the Basic plan exists for that: look at the process, choose a first scope and avoid buying too much. If the business already knows it needs closer implementation, the FDE plan covers that work. If it needs its own agent team and cover when people are away, the Full plan is the published ceiling.',
          },
        ],
      },
      {
        heading: {
          es: 'Qué se implementa',
          en: 'What gets implemented',
        },
        paragraphs: [
          {
            es: 'El trabajo concreto depende del plan. En Básico, USD 300 al mes, entra acceso a consultoría, un CRM básico para 5 usuarios y un chatbot de IA. En FDE, USD 600 al mes, entra trabajo de FDE, optimización de soluciones y marketing conectado al negocio. En Completo, USD 1000 al mes, se suman esos dos planes, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia.',
            en: 'The concrete work depends on the plan. Basic, USD 300 per month, includes access to consulting, a basic CRM for 5 users and an AI chatbot. FDE, USD 600 per month, includes FDE work, solution optimization and marketing connected to the business. Full, USD 1000 per month, adds those two plans, your own agent team and cover for 30 days of vacation or sick leave.',
          },
          {
            es: 'En todos los casos la información sale del negocio. Se cargan precios públicos, horarios, servicios y las respuestas que el equipo ya da. El agente no inventa un dato que no está. Si la consulta se sale del alcance, la pasa a una persona. Esa prueba se hace antes de conectar el canal con clientes reales.',
            en: 'In every case the information comes from the business. Public prices, hours, services and the answers the team already gives are loaded. The agent does not invent a detail that is not there. If the inquiry leaves the scope, it hands it to a person. That test happens before the channel is connected to real customers.',
          },
          {
            es: 'WhatsApp sigue siendo el canal más usado por las pymes en Bolivia, y AI Partner trabaja sobre WhatsApp Business cuando el flujo lo pide. También hay una página de tecnologías que explica ese punto. Lo importante no es el nombre de la herramienta: es que el cliente reciba una respuesta con la información aprobada y que el equipo vea lo que pasó.',
            en: 'WhatsApp is still the most used channel for small businesses in Bolivia, and AI Partner works on WhatsApp Business when the flow requires it. There is also a technology page that explains that point. The important thing is not the tool’s name: it is that the customer receives an answer with the approved information and that the team can see what happened.',
          },
        ],
      },
      {
        heading: {
          es: 'Cómo se trabaja desde Bolivia',
          en: 'How the work is done from Bolivia',
        },
        paragraphs: [
          {
            es: 'El arranque es una conversación, no un formulario eterno. En el diagnóstico se pide qué vende el negocio y quién responde hoy. Con eso se elige un plan. Después se configura, se prueba y se deja un canal de soporte. Los precios de referencia están en dólares y se facturan en bolivianos al tipo de cambio del día, para que una pyme local no tenga que adivinar el monto.',
            en: 'The start is a conversation, not an endless form. The assessment asks what the business sells and who answers today. With that a plan is chosen. Then it is configured, tested and a support channel is left. Reference prices are in US dollars and are billed in bolivianos at the day’s exchange rate, so a local small business does not have to guess the amount.',
          },
          {
            es: 'AI Partner no publica testimonios, rankings ni cifras de clientes en esta página porque no corresponde inventarlos. Lo que sí está publicado es el alcance, el precio, la ciudad y el contacto. Si una nota del blog habla de un escenario, lo marca como ejemplo ilustrativo. Esa misma regla vale acá.',
            en: 'AI Partner does not publish testimonials, rankings or client figures on this page because inventing them would be wrong. What is published is the scope, the price, the city and the contact. If a blog note talks about a scenario, it marks it as an illustrative example. The same rule applies here.',
          },
          {
            es: 'Para un negocio en Santa Cruz de la Sierra, la coordinación puede ser más cercana. Para un negocio en otra ciudad de Bolivia, el mismo equipo trabaja en remoto. En los dos casos el socio de IA tiene que responder en español, en horario local y con un número que se pueda verificar: +591 77056858.',
            en: 'For a business in Santa Cruz de la Sierra, coordination can be closer. For a business in another city in Bolivia, the same team works remotely. In both cases the AI partner has to reply in Spanish, in local hours and with a number that can be verified: +591 77056858.',
          },
        ],
      },
      {
        heading: {
          es: 'Dónde seguir',
          en: 'Where to go next',
        },
        paragraphs: [
          {
            es: 'Si querés comparar los tres planes, andá a precios. Si preferís contar el caso antes de elegir, usá el diagnóstico. Si buscás contexto, el blog tiene notas para pymes en Bolivia. Y si ya sabés que querés hablar, WhatsApp al +591 77056858 es el camino más corto. AI Partner Bolivia existe para ser ese socio de IA: local, concreto y con el alcance publicado.',
            en: 'If you want to compare the three plans, go to pricing. If you prefer to describe the case before choosing, use the assessment. If you want context, the blog has notes for small businesses in Bolivia. And if you already know you want to talk, WhatsApp at +591 77056858 is the shortest path. AI Partner Bolivia exists to be that AI partner: local, concrete and with the scope published.',
          },
          {
            es: 'También podés volver al inicio para ver capacidades, planes y el formulario de contacto. El sitio está en español en la raíz y en inglés bajo /en/. Esta página resume quiénes somos y cómo se contrata, sin agregar clientes ni resultados que no podemos mostrar.',
            en: 'You can also return home to see capabilities, plans and the contact form. The site is in Spanish at the root and in English under /en/. This page summarizes who we are and how to hire, without adding clients or results we cannot show.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: {
          es: '¿Qué es AI Partner Bolivia?',
          en: 'What is AI Partner Bolivia?',
        },
        answer: {
          es: 'Es el servicio de AI Partner para empresas en Bolivia: un socio de IA con base en Santa Cruz de la Sierra que implementa agentes y acompaña la operación.',
          en: 'It is AI Partner’s service for companies in Bolivia: an AI partner based in Santa Cruz de la Sierra that implements agents and supports the operation.',
        },
      },
      {
        question: {
          es: '¿Quién está detrás de AI Partner?',
          en: 'Who is behind AI Partner?',
        },
        answer: {
          es: 'AI Partner es una empresa unipersonal registrada en Santa Cruz, Bolivia, NIT 5861862012. El fundador es Eduardo Andrés Urzúa Udaeta.',
          en: 'AI Partner is a sole proprietorship registered in Santa Cruz, Bolivia, tax ID 5861862012. The founder is Eduardo Andrés Urzúa Udaeta.',
        },
      },
      {
        question: {
          es: '¿Cuáles son los planes de AI Partner?',
          en: 'What are AI Partner’s plans?',
        },
        answer: {
          es: 'Básico USD 300 al mes, FDE USD 600 y Completo USD 1000. El detalle de cada plan está en la página de precios.',
          en: 'Basic is USD 300 per month, FDE USD 600 and Full USD 1000. The detail of each plan is on the pricing page.',
        },
      },
      {
        question: {
          es: '¿Trabajan con empresas fuera de Santa Cruz?',
          en: 'Do you work with companies outside Santa Cruz?',
        },
        answer: {
          es: 'Sí. Santa Cruz de la Sierra se atiende de forma local y el resto de Bolivia de forma remota, por WhatsApp, correo y reuniones.',
          en: 'Yes. Santa Cruz de la Sierra is served locally and the rest of Bolivia remotely, by WhatsApp, email and meetings.',
        },
      },
      {
        question: {
          es: '¿Cómo empiezo?',
          en: 'How do I start?',
        },
        answer: {
          es: 'Escribí por WhatsApp al +591 77056858, pedí un diagnóstico o dejá tus datos en el formulario de inicio. Con eso se elige el plan y el primer alcance.',
          en: 'Write on WhatsApp at +591 77056858, request an assessment or leave your details on the homepage form. With that the plan and the first scope are chosen.',
        },
      },
    ],
  },
];

export function getSeoLanding(slug: string) {
  return seoLandings.find((page) => page.slug === slug);
}
