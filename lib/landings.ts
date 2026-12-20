import type {ContentSection, FaqItem, Localized} from '@/lib/content-types';

export type LandingPage = {
  slug: string;
  metaTitle: Localized;
  metaDescription: Localized;
  h1: Localized;
  intro: Localized[];
  sections: ContentSection[];
  exampleHeading: Localized;
  example: Localized[];
  faqs: FaqItem[];
};

export const landingPages: LandingPage[] = [
  {
    slug: 'agente-ia-whatsapp',
    metaTitle: {
      es: 'Agente de WhatsApp para comercios | AI Partner',
      en: 'WhatsApp agent for shops | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA atiende el WhatsApp de tu comercio las 24 horas: respuestas, catálogo y agenda. Suscripción desde USD 300/mes, implementación incluida.',
      en: 'An AI agent answers your shop’s WhatsApp around the clock: replies, catalog and scheduling. Subscription from USD 300/month, implementation included.',
    },
    h1: {
      es: 'Agente de WhatsApp para comercios',
      en: 'WhatsApp agent for shops',
    },
    intro: [
      {
        es: 'En un comercio de Santa Cruz las consultas llegan por WhatsApp: precio, stock, horario y si pueden pasar a retirar. Cuando el local está lleno o ya cerró, esos mensajes esperan. AI Partner es un software de agentes de IA para pymes. El agente de atención responde con tu catálogo y tus precios, y agenda si hace falta.',
        en: 'In a Santa Cruz shop, questions arrive on WhatsApp: price, stock, hours and whether someone can pick up. When the floor is busy or the shop is closed, those messages wait. AI Partner is AI agent software for small businesses. The service agent answers with your catalog and prices, and books a time when needed.',
      },
      {
        es: 'Pagás una suscripción mensual y la implementación está incluida. Cargamos tus productos, precios, horarios y preguntas frecuentes, conectamos el agente a tu WhatsApp y lo probamos antes de que hable con clientes. Vos ves las conversaciones. Cuando hace falta una persona, el agente pasa el chat a tu equipo.',
        en: 'You pay a monthly subscription and implementation is included. We load your products, prices, hours and frequent questions, connect the agent to your WhatsApp and test it before it talks to customers. You see the conversations. When a person is needed, the agent hands the chat to your team.',
      },
    ],
    sections: [
      {
        heading: {
          es: 'Qué hace el agente de atención',
          en: 'What the service agent does',
        },
        paragraphs: [
          {
            es: 'Responde al instante las preguntas que se repiten: precio, stock, horario y cómo llegar. Muestra el catálogo que vos aprobaste. No inventa un precio que no está cargado. Si el cliente pide algo que el agente no tiene, lo dice y deriva.',
            en: 'It answers the questions that repeat: price, stock, hours and how to get there. It shows the catalog you approved. It does not invent a price that was not loaded. If the customer asks for something the agent does not have, it says so and hands off.',
          },
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
        ],
      },
      {
        heading: {
          es: 'Cómo se contrata',
          en: 'How you subscribe',
        },
        paragraphs: [
          {
            es: 'Elegís el plan, nos contás cómo funciona el negocio y lo dejamos andando. No hay contrato de permanencia: podés cancelar cuando quieras y no se cobra el mes siguiente. Los precios están en dólares de referencia y se facturan en bolivianos al tipo de cambio del día.',
            en: 'You choose the plan, tell us how the business works and we leave it running. There is no lock-in contract: you can cancel whenever you want and the next month is not charged. Prices are US dollars for reference and are billed in bolivianos at the day’s exchange rate.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Un ejemplo ilustrativo, no un cliente',
      en: 'An illustrative example, not a customer',
    },
    example: [
      {
        es: 'Por ejemplo, un comercio que recibe de noche preguntas de precio y stock podría dejar que el agente responda con el catálogo y ofrezca un horario de retiro para el día siguiente. Una persona del equipo seguiría cerrando los pedidos especiales. Es una forma de imaginar el flujo. No es la historia de un cliente ni una cifra de ventas.',
        en: 'For example, a shop that gets price and stock questions at night could let the agent answer from the catalog and offer a pickup time for the next day. Someone on the team would still close special orders. This is a way to picture the flow. It is not a customer story or a sales figure.',
      },
    ],
    faqs: [
      {
        question: {es: '¿El agente reemplaza a quien atiende?', en: 'Does the agent replace the person who answers?'},
        answer: {
          es: 'No. Se encarga de lo repetitivo. Cuando una conversación necesita a una persona, la pasa a tu equipo.',
          en: 'No. It handles the repetitive part. When a conversation needs a person, it hands it to your team.',
        },
      },
      {
        question: {es: '¿Funciona con el WhatsApp que ya tengo?', en: 'Does it work with the WhatsApp I already have?'},
        answer: {
          es: 'Sí. Funciona sobre WhatsApp Business, en el número que tus clientes ya tienen guardado.',
          en: 'Yes. It runs on WhatsApp Business, on the number your customers already have saved.',
        },
      },
      {
        question: {es: '¿Cuánto cuesta?', en: 'How much does it cost?'},
        answer: {
          es: 'Básico USD 300 al mes, FDE USD 600 y Completo USD 1000. La implementación está incluida.',
          en: 'Basic is USD 300 per month, FDE USD 600 and Full USD 1000. Implementation is included.',
        },
      },
    ],
  },
  {
    slug: 'ia-para-clinicas',
    metaTitle: {
      es: 'Agente para clínicas y consultorios | AI Partner',
      en: 'Agent for clinics and practices | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA responde horarios, precios de consulta y agenda turnos por WhatsApp. Suscripción mensual para clínicas y consultorios de Santa Cruz, implementación incluida.',
      en: 'An AI agent answers hours, visit prices and books appointments on WhatsApp. Monthly subscription for clinics and practices in Santa Cruz, implementation included.',
    },
    h1: {
      es: 'Agente para clínicas y consultorios',
      en: 'Agent for clinics and practices',
    },
    intro: [
      {
        es: 'En una clínica o un consultorio de Santa Cruz la recepción confirma turnos, explica horarios y responde precios por WhatsApp mientras atiende la sala. El agente de AI Partner se queda con esa capa repetitiva: horarios, dirección, precios públicos y turnos que la clínica marcó como abiertos.',
        en: 'In a clinic or practice in Santa Cruz the front desk confirms visits, explains hours and answers prices on WhatsApp while the waiting room fills up. The AI Partner agent keeps that repetitive layer: hours, address, public prices and appointments the clinic marked as open.',
      },
      {
        es: 'No opina sobre síntomas, medicamentos ni tratamientos. Eso lo ve una persona del equipo. Si la conversación se sale de lo operativo, el agente la pasa. La implementación está incluida en la suscripción mensual.',
        en: 'It does not comment on symptoms, medication or treatment. A person on the team handles that. If the conversation leaves operations, the agent hands it over. Implementation is included in the monthly subscription.',
      },
    ],
    sections: [
      {
        heading: {es: 'Qué puede responder', en: 'What it can answer'},
        paragraphs: [
          {
            es: 'Horario de atención, cómo llegar, documentos para la primera visita, precio público de una evaluación y la política de reprogramación. Si la persona quiere un turno, propone franjas que la clínica dejó abiertas. No inventa disponibilidad.',
            en: 'Opening hours, how to arrive, documents for a first visit, the public price of an evaluation and the rescheduling policy. If the person wants an appointment, it offers windows the clinic left open. It does not invent availability.',
          },
        ],
      },
      {
        heading: {es: 'Qué plan encaja', en: 'Which plan fits'},
        paragraphs: [
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Ejemplo ilustrativo de una recepción',
      en: 'Illustrative example of a front desk',
    },
    example: [
      {
        es: 'Por ejemplo, una clínica que hoy confirma turnos a mano por la tarde podría dejar que el agente responda horarios y arme una lista de turnos tentativos para la mañana. La recepción confirmaría lo que necesita una persona. Es un escenario para imaginar el flujo, no el resultado de un consultorio atendido por AI Partner.',
        en: 'For example, a clinic that currently confirms visits by hand in the afternoon could let the agent answer hours and prepare a list of tentative appointments for the morning. The front desk would confirm anything that needs a person. This is a scenario to picture the flow, not the result of a practice served by AI Partner.',
      },
    ],
    faqs: [
      {
        question: {es: '¿El agente da indicaciones de salud?', en: 'Does the agent give health guidance?'},
        answer: {
          es: 'No. Solo usa la información operativa que la clínica aprobó. Síntomas, medicamentos y tratamientos se pasan a una persona.',
          en: 'No. It only uses operational information the clinic approved. Symptoms, medication and treatment are handed to a person.',
        },
      },
      {
        question: {es: '¿Sirve si la agenda está en una planilla?', en: 'Does it work if the calendar is a spreadsheet?'},
        answer: {
          es: 'Sí. Podemos empezar con una agenda simple. En el plan Completo se puede conectar con el sistema que ya usás.',
          en: 'Yes. We can start with a simple calendar. On the Full plan it can connect to the system you already use.',
        },
      },
      {
        question: {es: '¿Cuánto tarda en funcionar?', en: 'How long until it is running?'},
        answer: {
          es: 'Un agente de atención por WhatsApp se puede activar en pocos días si la información está lista. Las integraciones toman más tiempo.',
          en: 'A WhatsApp service agent can go live in a few days if the information is ready. Integrations take longer.',
        },
      },
    ],
  },
  {
    slug: 'ia-para-inmobiliarias',
    metaTitle: {
      es: 'Agente para inmobiliarias | AI Partner',
      en: 'Agent for real estate agencies | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA responde por WhatsApp sobre propiedades, arma la ficha y propone visitas. Suscripción mensual para inmobiliarias, implementación incluida.',
      en: 'An AI agent answers on WhatsApp about listings, shares the card and offers visits. Monthly subscription for real estate agencies, implementation included.',
    },
    h1: {
      es: 'Agente para inmobiliarias',
      en: 'Agent for real estate agencies',
    },
    intro: [
      {
        es: 'Una inmobiliaria recibe interesados por WhatsApp de noche y el fin de semana. El agente de AI Partner hace la primera conversación con la ficha que la oficina cargó: tipo de operación, zona, precio público y horarios de visita. No inventa metros ni disponibilidad.',
        en: 'A real estate agency receives inquiries on WhatsApp at night and on weekends. The AI Partner agent handles the first conversation with the card the office loaded: sale or rent, area, public price and visit times. It does not invent square meters or availability.',
      },
      {
        es: 'El asesor entra cuando hay una persona con datos mínimos, no para contestar “¿sigue disponible?” por décima vez. La negociación y la visita siguen en el equipo. La implementación está incluida en la suscripción.',
        en: 'The salesperson steps in when someone has the minimum details, not to answer “is it still available?” for the tenth time. Negotiation and the visit stay with the team. Implementation is included in the subscription.',
      },
    ],
    sections: [
      {
        heading: {es: 'Qué queda en el agente y qué no', en: 'What stays with the agent'},
        paragraphs: [
          {
            es: 'El agente informa el precio público de la ficha y propone bloques de visita que la oficina marcó. Una contraoferta o una consulta comercial pasa a una persona. Si un dato no está en la ficha, no lo completa.',
            en: 'The agent shares the public price on the card and offers visit blocks the office marked. A counteroffer or a commercial question goes to a person. If a detail is not on the card, it does not fill it in.',
          },
        ],
      },
      {
        heading: {es: 'Planes', en: 'Plans'},
        paragraphs: [
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Ejemplo ilustrativo de un aviso de fin de semana',
      en: 'Illustrative example of a weekend listing',
    },
    example: [
      {
        es: 'Por ejemplo, una inmobiliaria que publica un departamento el viernes podría dejar que el agente pregunte si buscan alquiler o compra y ofrezca dos bloques del lunes. El sábado el equipo vería una lista con esos datos. Sirve para imaginarse el orden del trabajo. No es la historia de un cliente ni una cifra de visitas.',
        en: 'For example, an agency that publishes an apartment on Friday could let the agent ask whether people want to rent or buy and offer two Monday windows. On Saturday the team would see a list with those details. It is a way to picture the work. It is not a customer story or a count of visits.',
      },
    ],
    faqs: [
      {
        question: {es: '¿El agente negocia el precio?', en: 'Does the agent negotiate the price?'},
        answer: {
          es: 'No. Informa el precio público de la ficha y pasa la contraoferta a una persona del equipo.',
          en: 'No. It shares the public listing price and hands the counteroffer to someone on the team.',
        },
      },
      {
        question: {es: '¿Hay que cargar cada inmueble en otro sistema?', en: 'Do we have to retype every property?'},
        answer: {
          es: 'Usamos la fuente que ya tengas. En el plan Completo conectamos el agente con ese sistema. Si el dato no está, el agente no lo inventa.',
          en: 'We use the source you already have. On the Full plan we connect the agent to that system. If the detail is not there, the agent does not invent it.',
        },
      },
      {
        question: {es: '¿Puedo cancelar?', en: 'Can I cancel?'},
        answer: {
          es: 'Sí. No hay contrato de permanencia. Si cancelás, no se cobra el mes siguiente.',
          en: 'Yes. There is no lock-in contract. If you cancel, the next month is not charged.',
        },
      },
    ],
  },
  {
    slug: 'agente-para-ferreterias',
    metaTitle: {
      es: 'Agente para ferreterías y distribuidoras | AI Partner',
      en: 'Agent for hardware stores and distributors | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA responde stock, precios y cotizaciones por WhatsApp para ferreterías y distribuidoras. Suscripción desde USD 300/mes, implementación incluida.',
      en: 'An AI agent answers stock, prices and quotes on WhatsApp for hardware stores and distributors. Subscription from USD 300/month, implementation included.',
    },
    h1: {
      es: 'Agente para ferreterías y distribuidoras',
      en: 'Agent for hardware stores and distributors',
    },
    intro: [
      {
        es: 'En una ferretería o una distribuidora el WhatsApp es el mostrador: “¿tienen este código?”, “¿a cómo está el bulto?”, “¿llega hoy?”. El mismo equipo cotiza, despacha y anota el stock. AI Partner pone un agente a responder con tu catálogo y tus precios, y a avisar cuando un producto se está acabando si el plan lo incluye.',
        en: 'In a hardware store or a distributor, WhatsApp is the counter: “do you have this code?”, “what’s the price of the pack?”, “does it arrive today?”. The same team quotes, dispatches and writes down stock. AI Partner puts an agent on replies from your catalog and prices, and on warnings when a product is running out if the plan includes that.',
      },
      {
        es: 'No prometemos una cantidad de horas recuperadas. Dejamos el agente funcionando con la información que nos das, lo probamos antes de atender clientes y vos ves las conversaciones. La implementación está incluida.',
        en: 'We do not promise a number of hours saved. We leave the agent running with the information you give us, we test it before it serves customers and you see the conversations. Implementation is included.',
      },
    ],
    sections: [
      {
        heading: {es: 'Atención, cotización y stock', en: 'Service, quotes and stock'},
        paragraphs: [
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
          {
            es: 'Si el precio o el stock no está cargado, el agente no lo inventa: pasa la pregunta a una persona. Eso se prueba antes de conectar el número de clientes.',
            en: 'If the price or the stock is not loaded, the agent does not invent it: it passes the question to a person. That is tested before the customer number is connected.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Ejemplo ilustrativo de un pedido por chat',
      en: 'Illustrative example of an order in chat',
    },
    example: [
      {
        es: 'Por ejemplo, una distribuidora que recibe pedidos por WhatsApp podría dejar que el agente confirme si el código está en el catálogo, arme la cotización con el precio cargado y avise al equipo cuando falte un dato. Una persona seguiría aprobando precios especiales. Es un diseño de flujo, no el resultado de un cliente.',
        en: 'For example, a distributor that receives orders on WhatsApp could let the agent confirm whether the code is in the catalog, build the quote with the loaded price and tell the team when a field is missing. A person would still approve special prices. This is a flow design, not a customer result.',
      },
    ],
    faqs: [
      {
        question: {es: '¿Tengo que dejar mi sistema actual?', en: 'Do I have to leave my current system?'},
        answer: {
          es: 'No. En el plan Completo conectamos los agentes con las planillas o el sistema de ventas o facturación que ya usás.',
          en: 'No. On the Full plan we connect the agents to the spreadsheets or the sales or invoicing system you already use.',
        },
      },
      {
        question: {es: '¿El agente actualiza el inventario?', en: 'Does the agent update inventory?'},
        answer: {
          es: 'En el plan Completo, sí: consulta y actualiza el stock y avisa cuando un producto se está acabando. En Básico y FDE esa parte no está incluida.',
          en: 'On the Full plan, yes: it checks and updates stock and warns you when a product is running out. Basic and FDE do not include that.',
        },
      },
      {
        question: {es: '¿Cómo se paga?', en: 'How do I pay?'},
        answer: {
          es: 'Con una suscripción mensual. Los precios están en dólares de referencia y se facturan en bolivianos al tipo de cambio del día.',
          en: 'With a monthly subscription. Prices are in US dollars for reference and are billed in bolivianos at the day’s exchange rate.',
        },
      },
    ],
  },
  {
    slug: 'agente-para-restaurantes',
    metaTitle: {
      es: 'Agente para restaurantes y delivery | AI Partner',
      en: 'Agent for restaurants and delivery | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA responde menú, horarios y reservas por WhatsApp. Suscripción mensual para restaurantes y delivery de Santa Cruz, implementación incluida.',
      en: 'An AI agent answers the menu, hours and reservations on WhatsApp. Monthly subscription for restaurants and delivery in Santa Cruz, implementation included.',
    },
    h1: {
      es: 'Agente para restaurantes y delivery',
      en: 'Agent for restaurants and delivery',
    },
    intro: [
      {
        es: 'En un restaurante de Santa Cruz el WhatsApp pregunta lo mismo mientras la cocina está llena: qué hay hoy, a qué hora cierran, si llegan a una zona y si queda mesa. El agente de AI Partner responde con el menú, los precios y los horarios que el local cargó, y ofrece turnos o franjas de retiro que quedaron abiertas.',
        en: 'In a Santa Cruz restaurant, WhatsApp asks the same things while the kitchen is full: what’s on today, what time you close, whether you deliver to an area and whether a table is left. The AI Partner agent answers with the menu, prices and hours the place loaded, and offers seating or pickup windows that were left open.',
      },
      {
        es: 'No inventa un plato que no está en la carta ni un precio de promoción que no cargaste. Un pedido especial, una queja o un pago que necesita a una persona pasa al equipo. La implementación está incluida en la suscripción mensual.',
        en: 'It does not invent a dish that is not on the menu or a promo price you did not load. A special order, a complaint or a payment that needs a person goes to the team. Implementation is included in the monthly subscription.',
      },
    ],
    sections: [
      {
        heading: {es: 'Qué atiende el agente', en: 'What the agent handles'},
        paragraphs: [
          {
            es: 'Carta del día, precios públicos, horario, dirección, zonas de delivery que marcaste y la política de reserva. Si alguien pide una mesa, propone los bloques que el local dejó libres. Si el dato no está, no lo completa: lo pasa.',
            en: 'The day’s menu, public prices, hours, address, delivery zones you marked and the reservation policy. If someone wants a table, it offers the blocks the place left open. If the detail is not there, it does not fill it in: it hands it over.',
          },
        ],
      },
      {
        heading: {es: 'Qué plan encaja', en: 'Which plan fits'},
        paragraphs: [
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Ejemplo ilustrativo de un sábado a la noche',
      en: 'Illustrative example of a Saturday night',
    },
    example: [
      {
        es: 'Por ejemplo, un restaurante que recibe “¿hay mesa para cuatro?” mientras atiende el salón podría dejar que el agente responda con los bloques libres y el menú del día. Una persona seguiría confirmando un evento o un menú a medida. Es una forma de imaginar el flujo. No es la historia de un cliente ni una cifra de reservas.',
        en: 'For example, a restaurant that gets “is there a table for four?” while the floor is busy could let the agent answer with the open blocks and the day’s menu. A person would still confirm an event or a custom menu. This is a way to picture the flow. It is not a customer story or a count of reservations.',
      },
    ],
    faqs: [
      {
        question: {es: '¿El agente cobra el pedido?', en: 'Does the agent charge the order?'},
        answer: {
          es: 'No en el plan Básico. Informa precios y pasa el pago a una persona. Facturación entra en el plan Completo.',
          en: 'Not on the Basic plan. It shares prices and hands payment to a person. Invoicing is on the Full plan.',
        },
      },
      {
        question: {es: '¿Sirve si el menú cambia cada día?', en: 'Does it work if the menu changes every day?'},
        answer: {
          es: 'Sí. Cargamos la carta que nos das y la actualizamos cuando nos avisás. Si un plato no está cargado, el agente no lo ofrece.',
          en: 'Yes. We load the menu you give us and update it when you tell us. If a dish is not loaded, the agent does not offer it.',
        },
      },
      {
        question: {es: '¿Funciona con el WhatsApp del local?', en: 'Does it work with the restaurant’s WhatsApp?'},
        answer: {
          es: 'Sí. Funciona sobre WhatsApp Business, en el número que tus clientes ya tienen guardado.',
          en: 'Yes. It runs on WhatsApp Business, on the number your customers already have saved.',
        },
      },
    ],
  },
  {
    slug: 'agente-para-talleres',
    metaTitle: {
      es: 'Agente para talleres mecánicos | AI Partner',
      en: 'Agent for auto repair shops | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA responde horarios, servicios y precios públicos por WhatsApp y agenda el ingreso del vehículo. Suscripción para talleres de Santa Cruz, implementación incluida.',
      en: 'An AI agent answers hours, services and public prices on WhatsApp and books the vehicle drop-off. Subscription for repair shops in Santa Cruz, implementation included.',
    },
    h1: {
      es: 'Agente para talleres mecánicos',
      en: 'Agent for auto repair shops',
    },
    intro: [
      {
        es: 'En un taller el WhatsApp suena mientras hay un auto en el elevador: horario, si hacen cambio de aceite, cuánto sale un servicio publicado y cuándo pueden dejar el vehículo. El agente de AI Partner responde con la lista de servicios y los precios que el taller cargó, y propone turnos de ingreso que quedaron abiertos.',
        en: 'In a repair shop WhatsApp rings while a car is on the lift: hours, whether you do an oil change, the price of a published service and when they can drop the vehicle off. The AI Partner agent answers with the service list and prices the shop loaded, and offers drop-off times that were left open.',
      },
      {
        es: 'No diagnostica una falla ni promete un repuesto que no está en la lista. Si hace falta ver el auto, lo dice y pasa la conversación a una persona del taller. La implementación está incluida.',
        en: 'It does not diagnose a fault or promise a part that is not on the list. If the car needs to be seen, it says so and hands the conversation to someone at the shop. Implementation is included.',
      },
    ],
    sections: [
      {
        heading: {es: 'Qué responde y qué deriva', en: 'What it answers and what it hands off'},
        paragraphs: [
          {
            es: 'Horario, dirección, servicios con precio público y la política de ingreso. Un presupuesto que depende de desarmar el vehículo, o un repuesto que no está cargado, pasa al equipo. El agente no inventa una causa ni un plazo de entrega.',
            en: 'Hours, address, services with a public price and the drop-off policy. A quote that depends on opening the vehicle, or a part that is not loaded, goes to the team. The agent does not invent a cause or a delivery date.',
          },
        ],
      },
      {
        heading: {es: 'Planes', en: 'Plans'},
        paragraphs: [
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Ejemplo ilustrativo de un lunes a primera hora',
      en: 'Illustrative example of an early Monday',
    },
    example: [
      {
        es: 'Por ejemplo, un taller que el domingo recibe “¿hacen frenos y a qué hora los dejo?” podría dejar que el agente confirme si ese servicio está en la lista y ofrezca un bloque del lunes. El mecánico seguiría viendo el auto antes de dar un precio que no está publicado. Es un escenario para imaginar el flujo, no el resultado de un taller atendido por AI Partner.',
        en: 'For example, a shop that on Sunday gets “do you do brakes and what time can I drop it off?” could let the agent confirm whether that service is on the list and offer a Monday window. The mechanic would still look at the car before giving a price that is not published. This is a scenario to picture the flow, not the result of a shop served by AI Partner.',
      },
    ],
    faqs: [
      {
        question: {es: '¿El agente dice qué le pasa al auto?', en: 'Does the agent say what is wrong with the car?'},
        answer: {
          es: 'No. No diagnostica. Si la consulta necesita ver el vehículo, la pasa a una persona.',
          en: 'No. It does not diagnose. If the question needs someone to see the vehicle, it hands it to a person.',
        },
      },
      {
        question: {es: '¿Puede dar el precio de un repuesto?', en: 'Can it give a parts price?'},
        answer: {
          es: 'Solo si ese precio está cargado. Si no está, no lo inventa y pasa la pregunta.',
          en: 'Only if that price is loaded. If it is not, it does not invent it and passes the question on.',
        },
      },
      {
        question: {es: '¿Cuánto tarda en funcionar?', en: 'How long until it is running?'},
        answer: {
          es: 'Un agente de atención por WhatsApp se puede activar en pocos días si la lista de servicios está lista. Las integraciones toman más tiempo.',
          en: 'A WhatsApp service agent can go live in a few days if the service list is ready. Integrations take longer.',
        },
      },
    ],
  },
  {
    slug: 'agente-para-salones',
    metaTitle: {
      es: 'Agente para salones y barberías | AI Partner',
      en: 'Agent for salons and barbershops | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA responde servicios, precios y agenda turnos por WhatsApp. Suscripción mensual para salones, barberías y spas, implementación incluida.',
      en: 'An AI agent answers services, prices and books appointments on WhatsApp. Monthly subscription for salons, barbershops and spas, implementation included.',
    },
    h1: {
      es: 'Agente para salones y barberías',
      en: 'Agent for salons and barbershops',
    },
    intro: [
      {
        es: 'En un salón o una barbería de Santa Cruz los mensajes llegan mientras hay alguien en la silla: precio de un corte, si atienden hoy y a qué hora hay lugar. El agente de AI Partner responde con la lista de servicios y los precios que el local cargó, y ofrece turnos que quedaron abiertos.',
        en: 'In a Santa Cruz salon or barbershop the messages arrive while someone is in the chair: the price of a cut, whether you are open today and what time is free. The AI Partner agent answers with the service list and prices the place loaded, and offers appointments that were left open.',
      },
      {
        es: 'No promete un resultado ni inventa un hueco en la agenda. Un trabajo que no está en la lista, o una queja, pasa a una persona del equipo. La implementación está incluida en la suscripción.',
        en: 'It does not promise a result or invent a gap in the calendar. Work that is not on the list, or a complaint, goes to someone on the team. Implementation is included in the subscription.',
      },
    ],
    sections: [
      {
        heading: {es: 'Turnos y precios', en: 'Appointments and prices'},
        paragraphs: [
          {
            es: 'Horario, dirección, servicios con precio público y la política de cancelación. Si la persona pide un turno, el agente propone franjas que el salón marcó como libres. No confirma un horario que no está cargado.',
            en: 'Hours, address, services with a public price and the cancellation policy. If the person wants an appointment, the agent offers windows the salon marked as open. It does not confirm a time that is not loaded.',
          },
        ],
      },
      {
        heading: {es: 'Qué plan encaja', en: 'Which plan fits'},
        paragraphs: [
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Ejemplo ilustrativo de una tarde llena',
      en: 'Illustrative example of a full afternoon',
    },
    example: [
      {
        es: 'Por ejemplo, una barbería que no alcanza a contestar el sábado podría dejar que el agente responda el precio del corte y ofrezca dos turnos del lunes. Una persona seguiría acomodando un trabajo que no está en la lista. Sirve para imaginarse el orden del trabajo. No es la historia de un cliente.',
        en: 'For example, a barbershop that cannot keep up with Saturday messages could let the agent answer the price of a cut and offer two Monday appointments. A person would still fit in work that is not on the list. It is a way to picture the work. It is not a customer story.',
      },
    ],
    faqs: [
      {
        question: {es: '¿El agente elige al profesional?', en: 'Does the agent pick the stylist?'},
        answer: {
          es: 'Solo si el salón cargó esa preferencia y hay un turno abierto con esa persona. Si no está, pregunta y pasa la elección al equipo.',
          en: 'Only if the salon loaded that preference and there is an open appointment with that person. If it is not there, it asks and hands the choice to the team.',
        },
      },
      {
        question: {es: '¿Sirve para un spa con varios servicios?', en: 'Does it work for a spa with many services?'},
        answer: {
          es: 'Sí. La lista puede incluir cortes, color, manos y otros servicios con el precio que vos aprobaste. Lo que no está en la lista no se ofrece.',
          en: 'Yes. The list can include cuts, color, nails and other services at the price you approved. What is not on the list is not offered.',
        },
      },
      {
        question: {es: '¿Puedo cancelar?', en: 'Can I cancel?'},
        answer: {
          es: 'Sí. No hay contrato de permanencia. Si cancelás, no se cobra el mes siguiente.',
          en: 'Yes. There is no lock-in contract. If you cancel, the next month is not charged.',
        },
      },
    ],
  },
  {
    slug: 'agente-para-academias',
    metaTitle: {
      es: 'Agente para academias y cursos | AI Partner',
      en: 'Agent for academies and courses | AI Partner',
    },
    metaDescription: {
      es: 'Un agente de IA responde horarios, cupos y precios de cursos por WhatsApp. Suscripción mensual para academias e institutos, implementación incluida.',
      en: 'An AI agent answers schedules, seats and course prices on WhatsApp. Monthly subscription for academies and institutes, implementation included.',
    },
    h1: {
      es: 'Agente para academias y cursos',
      en: 'Agent for academies and courses',
    },
    intro: [
      {
        es: 'Una academia recibe interesados por WhatsApp a la noche: qué cursos hay, cuándo empieza el grupo, cuánto cuesta y si queda lugar. El agente de AI Partner hace esa primera conversación con la ficha que el instituto cargó. No inventa un horario ni un cupo.',
        en: 'An academy gets inquiries on WhatsApp at night: which courses are open, when the group starts, the price and whether a seat is left. The AI Partner agent handles that first conversation with the card the institute loaded. It does not invent a schedule or a seat.',
      },
      {
        es: 'La inscripción, un descuento que no está publicado y una consulta sobre el contenido del curso pasan a una persona del equipo. Vos ves las conversaciones. La implementación está incluida.',
        en: 'Enrollment, a discount that is not published and a question about course content go to someone on the team. You see the conversations. Implementation is included.',
      },
    ],
    sections: [
      {
        heading: {es: 'Qué informa el agente', en: 'What the agent shares'},
        paragraphs: [
          {
            es: 'Nombre del curso, días, horario, precio público, dirección y los cupos que marcaste como abiertos. Si alguien quiere anotarse, el agente toma los datos mínimos y los deja para el equipo. No confirma una vacante que no está cargada.',
            en: 'Course name, days, time, public price, address and the seats you marked as open. If someone wants to enroll, the agent collects the minimum details and leaves them for the team. It does not confirm a seat that is not loaded.',
          },
        ],
      },
      {
        heading: {es: 'Planes', en: 'Plans'},
        paragraphs: [
          {
            es: 'Los planes publicados son Básico USD 300 al mes (consultoría, CRM básico para 5 usuarios y chatbot de IA), FDE USD 600 (trabajo de FDE, optimización de soluciones y marketing conectado al negocio) y Completo USD 1000 (los planes anteriores, un equipo de agentes propio y cobertura por 30 días de vacaciones o licencia). El detalle está en la página de precios.',
            en: 'The published plans are Basic USD 300 per month (consulting, a basic CRM for 5 users and an AI chatbot), FDE USD 600 (FDE work, solution optimization and marketing connected to the business) and Full USD 1000 (the previous plans, your own agent team and cover for 30 days of vacation or sick leave). The detail is on the pricing page.',
          },
        ],
      },
    ],
    exampleHeading: {
      es: 'Ejemplo ilustrativo de una consulta de noche',
      en: 'Illustrative example of a nighttime inquiry',
    },
    example: [
      {
        es: 'Por ejemplo, un instituto que publica un curso el viernes podría dejar que el agente pregunte el nombre y el horario que le sirve, y deje la lista para el lunes. Una persona seguiría confirmando el pago y el cupo. Es un diseño de flujo, no el resultado de un cliente ni una cifra de inscripciones.',
        en: 'For example, an institute that publishes a course on Friday could let the agent ask for the name and the schedule that works, and leave the list for Monday. A person would still confirm payment and the seat. This is a flow design, not a customer result or a count of enrollments.',
      },
    ],
    faqs: [
      {
        question: {es: '¿El agente inscribe y cobra?', en: 'Does the agent enroll and charge?'},
        answer: {
          es: 'Toma los datos y pasa la inscripción a una persona. El cobro y la factura, si los querés en el agente, entran en el plan Completo.',
          en: 'It collects the details and hands enrollment to a person. Charging and the invoice, if you want them in the agent, are on the Full plan.',
        },
      },
      {
        question: {es: '¿Sirve si los horarios están en una planilla?', en: 'Does it work if schedules are in a spreadsheet?'},
        answer: {
          es: 'Sí. Podemos empezar con esa planilla. En el plan Completo se puede conectar con el sistema que ya usás.',
          en: 'Yes. We can start with that spreadsheet. On the Full plan it can connect to the system you already use.',
        },
      },
      {
        question: {es: '¿Cómo se paga?', en: 'How do I pay?'},
        answer: {
          es: 'Con una suscripción mensual. Los precios están en dólares de referencia y se facturan en bolivianos al tipo de cambio del día.',
          en: 'With a monthly subscription. Prices are in US dollars for reference and are billed in bolivianos at the day’s exchange rate.',
        },
      },
    ],
  },
];

export function getLanding(slug: string) {
  return landingPages.find((page) => page.slug === slug);
}
