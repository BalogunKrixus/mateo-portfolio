/*
  ============================================================
  CONTENT — edit this file to update the site.
  CONTENIDO — edita este archivo para actualizar el sitio.
  ============================================================
  Every text has two versions: es (español) and en (English).
  Cada texto tiene dos versiones: es (español) y en (English).

  Images: put files in /images and write their path, e.g. "images/food-1.jpg".
  Imágenes: guarda los archivos en /images y escribe su ruta, ej. "images/food-1.jpg".
*/
window.SITE = {
  // Shows the "draft for review" ribbon at the top. Set to false when it goes live.
  // Muestra la cinta de "borrador". Cambia a false cuando se publique.
  draft: false,

  person: {
    name: "Mateo España Portilla",
    city: "Leicester, United Kingdom",
    // Shown on the polaroid in the hero / Se muestra en la polaroid
    photoCaption: "Leicester, UK",
    email: "espanaportilla@gmail.com",
    // Contact form messages are delivered to this address by FormSubmit (formsubmit.co).
    // Los mensajes del formulario llegan a este correo a través de FormSubmit.
    formEmail: "espanaportilla@gmail.com",
    // Your photo (portrait, about 4:5) / Tu foto (vertical, aprox. 4:5)
    photo: "images/mateo.jpg",
    photoCrop: false,
    links: [
      { label: "Behance", url: "https://www.behance.net/espanaport8acb", handle: "behance.net/espanaport8acb" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/mateo-espa%C3%B1a-portilla-836b1614a", handle: "mateo-españa-portilla" },
      { label: "Instagram", url: "https://www.instagram.com/colibriasulado", handle: "@colibriasulado" }
    ]
  },

  // Interface text / Textos de la interfaz
  t: {
    es: {
      draft: "Borrador v0.1 para revisión de Mateo · imágenes temporales desde Behance",
      navWork: "Proyectos", navType: "Tipografía", navAbout: "Sobre mí", navContact: "Contacto",
      heroHello: "¡Hola!", heroName: "Soy Mateo",
      heroRole: "Diseñador gráfico e ilustrador colombiano, hoy en Leicester, Reino Unido. Diseño con una mirada sensible y atenta a los detalles: food design, lettering, editorial e identidad visual.",
      available: "Disponible para freelance y tiempo completo",
      ctaWork: "Ver proyectos", ctaMail: "Escríbeme",
      ticker: ["Food design", "Lettering", "Diseño editorial", "Identidad visual", "Ilustración", "Fotografía", "Diseño sonoro"],
      workTitle: "Proyectos",
      workLede: "Trabajo académico, social y personal hecho entre 2018 y 2024.",
      all: "Todo",
      view: "Ver proyecto", close: "Cerrar", prev: "Anterior", next: "Siguiente",
      onBehance: "Ver completo en Behance", tools: "Herramientas", year: "Año", with: "En colaboración con",
      typeTitle: "Sample Sans",
      typeLede: "Una tipografía display donde dos culturas se encuentran en la pista de baile. La estamos diseñando Christopher Balogun, diseñador yoruba de Nigeria, y yo, para llevar la audacia y el color de Nigeria y Colombia a un solo alfabeto.",
      typeNote: "Fustes que se abren, contraformas inclinadas y un ritmo que rebota: las letras bailan. Hecha para titulares, carteles, empaques y festivales.",
      typeTry: "Escribe algo", typeSize: "Tamaño",
      typeSample: "¡Qué viva el Carnaval de Negros y Blancos!",
      presets: ["¡Qué viva el Carnaval!", "Sabor, color y movimiento", "Pasto 2026", "abcdefghijklmnñopqrstuvwxyz"],
      glyphs: "Caracteres", status: "Estado", statusText: "Versión 1.000, primer borrador. Licencia SIL Open Font. En camino a Google Fonts.",
      roadmap: ["Acentos y eñe completos para el español (esta web usa una versión provisional)", "Letras del yoruba: Ẹ Ọ Ṣ y marcas tonales", "Limpieza de contornos y peso de los símbolos", "Nombre final de la familia"],
      repo: "Ver el código de la fuente",
      aboutTitle: "Sobre mí",
      bio: [
        "Soy Mateo España Portilla, diseñador gráfico e ilustrador. Me apasiona crear desde una mirada sensible y presente en los detalles, y siempre busco nuevas formas de expresión que respondan con eficiencia a las necesidades de mi entorno.",
        "Mi trabajo reúne proyectos académicos, independientes y personales: comida convertida en letras, revistas, marcas, fotografía y piezas hechas con y para la comunidad de Pasto."
      ],
      experience: "Experiencia", education: "Educación", languages: "Idiomas", skills: "Habilidades", software: "Software",
      jobs: [
        { role: "Freelance", org: "Proyectos creativos y culturales", when: "Dic 2023 – hoy", what: "Ilustración, fotografía, diseño editorial, branding e identidad visual, social media, edición sonora y postproducción audiovisual." },
        { role: "Práctica profesional y diseñador gráfico", org: "Fundación Amparo San José", when: "Feb – Jun 2021", what: "Piezas para redes sociales, rediseño de marca, diseño editorial, fotografía, diseño de información y actualización de la página web." },
        { role: "Monitor de apoyo en diseño gráfico", org: "Oficina de Acreditación y Certificación, Universidad de Nariño", when: "2018 – 2022", what: "Piezas para redes, mailings, presentaciones, marca, editorial, restauración fotográfica, impresos, estrategias creativas, ilustración, invitaciones y edición de video." }
      ],
      school: [
        { degree: "Maestría en Innovación y Gestión del Diseño", org: "De Montfort University", when: "2024 – 2025" },
        { degree: "Diseño Gráfico y Multimedial", org: "Universidad de Nariño, sede Torobajo", when: "2016 – 2023" }
      ],
      langs: [{ name: "Español", level: "Nativo" }, { name: "Inglés", level: "Avanzado (B2), con experiencia laboral presencial en Estados Unidos" }],
      skillList: ["Food design", "Diseño editorial", "Diseño sonoro", "Branding e identidad visual", "Ilustración", "Fotografía", "Social media", "Postproducción audiovisual", "Infografías"],
      contactTitle: "¿Hablamos?",
      contactLede: "Cuéntame tu proyecto. Respondo en español o en inglés.",
      copy: "Copiar", copied: "Copiado",
      formTitle: "Envíame un mensaje", fName: "Nombre", fEmail: "Tu correo", fMsg: "Mensaje", fSend: "Enviar mensaje",
      fSending: "Enviando…", fOk: "¡Gracias! Tu mensaje llegó. Te respondo pronto.",
      fErr: "No se pudo enviar. Escríbeme directamente a",
      orMail: "O escríbeme directamente"
    },
    en: {
      draft: "Draft v0.1 for Mateo's review · temporary images from Behance",
      navWork: "Work", navType: "Type", navAbout: "About", navContact: "Contact",
      heroHello: "¡Hola!", heroName: "I'm Mateo",
      heroRole: "Colombian graphic designer and illustrator, now based in Leicester, United Kingdom. I design with a sensitive eye and close attention to detail: food design, lettering, editorial and visual identity.",
      available: "Available for freelance and full-time work",
      ctaWork: "See the work", ctaMail: "Write to me",
      ticker: ["Food design", "Lettering", "Editorial design", "Visual identity", "Illustration", "Photography", "Sound design"],
      workTitle: "Work",
      workLede: "Academic, social and personal projects made between 2018 and 2024.",
      all: "All",
      view: "View project", close: "Close", prev: "Previous", next: "Next",
      onBehance: "See it in full on Behance", tools: "Tools", year: "Year", with: "In collaboration with",
      typeTitle: "Sample Sans",
      typeLede: "A display typeface where two cultures meet on the dance floor. Christopher Balogun, a Yoruba designer from Nigeria, and I are drawing it together to bring the boldness and colour of Nigeria and Colombia into one alphabet.",
      typeNote: "Flared stems, leaning counters and a bouncing rhythm make the letters dance. Made for headlines, posters, packaging and festivals.",
      typeTry: "Type something", typeSize: "Size",
      typeSample: "Two cultures on one dance floor",
      presets: ["Flavour, colour, rhythm", "Two cultures on one dance floor", "Pasto 2026", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
      glyphs: "Characters", status: "Status", statusText: "Version 1.000, first draft. SIL Open Font License. Headed for Google Fonts.",
      roadmap: ["Full Spanish accents and ñ (this site uses a stopgap build)", "Yoruba letters: Ẹ Ọ Ṣ and tone marks", "Outline clean-up and symbol weights", "Final family name"],
      repo: "See the font's source",
      aboutTitle: "About",
      bio: [
        "I'm Mateo España Portilla, a graphic designer and illustrator. I love making things with a sensitive eye that stays present in the details, and I'm always looking for new ways of expressing ideas that answer the real needs around me.",
        "My work brings together academic, independent and personal projects: food turned into lettering, magazines, brands, photography, and pieces made with and for the community of Pasto."
      ],
      experience: "Experience", education: "Education", languages: "Languages", skills: "Skills", software: "Software",
      jobs: [
        { role: "Freelance", org: "Creative and cultural projects", when: "Dec 2023 – now", what: "Illustration, photography, editorial design, branding and visual identity, social media, sound editing and video post-production." },
        { role: "Design intern and graphic designer", org: "Fundación Amparo San José", when: "Feb – Jun 2021", what: "Social media graphics, brand redesign, editorial design, photography, information design and website updates." },
        { role: "Graphic design assistant", org: "Accreditation and Certification Office, Universidad de Nariño", when: "2018 – 2022", what: "Social graphics, mailings, presentations, branding, editorial, photo restoration, print, creative strategy, illustration, invitations and video editing." }
      ],
      school: [
        { degree: "Master's in Design Innovation and Management", org: "De Montfort University", when: "2024 – 2025" },
        { degree: "Graphic and Multimedia Design", org: "Universidad de Nariño, Torobajo campus", when: "2016 – 2023" }
      ],
      langs: [{ name: "Spanish", level: "Native" }, { name: "English", level: "Advanced (B2), with on-site work experience in the United States" }],
      skillList: ["Food design", "Editorial design", "Sound design", "Branding and visual identity", "Illustration", "Photography", "Social media", "Video post-production", "Infographics"],
      contactTitle: "Let's talk",
      contactLede: "Tell me about your project. I reply in Spanish or English.",
      copy: "Copy", copied: "Copied",
      formTitle: "Send me a message", fName: "Name", fEmail: "Your email", fMsg: "Message", fSend: "Send message",
      fSending: "Sending…", fOk: "Thank you! Your message is on its way. I'll reply soon.",
      fErr: "It couldn't be sent. Email me directly at",
      orMail: "Or email me directly"
    }
  },

  // Software badges / Insignias de software
  software: ["Ps", "Ai", "Id", "Pr", "Au", "Lr"],

  // Filter categories / Categorías del filtro
  cats: {
    branding: { es: "Branding", en: "Branding" },
    editorial: { es: "Editorial", en: "Editorial" },
    lettering: { es: "Lettering", en: "Lettering" },
    illustration: { es: "Ilustración", en: "Illustration" },
    photo: { es: "Fotografía", en: "Photography" },
    social: { es: "Diseño social", en: "Social design" }
  },

  /*
    PROJECTS / PROYECTOS
    Order here = order on the page. The first one is shown large.
    El orden aquí = el orden en la página. El primero se muestra grande.
    colour: background behind the card while the image loads (vermilion, cobalt, marigold, ink, rose, leaf)
  */
  projects: [
    {
      id: "fundacion-servicio-social",
      title: "Servicio Social de Diseño",
      client: "Fundación Amparo San José",
      year: 2021, cats: ["branding", "editorial", "social", "photo"], colour: "leaf",
      tools: ["Illustrator", "Photoshop", "InDesign"],
      summary: {
        es: "Diseño para una fundación de Pasto que acompaña a personas mayores: rediseño de marca, carteles con retratos en collage de sus residentes, piezas editoriales, fotografía y web.",
        en: "Design for a foundation in Pasto that cares for older adults: a brand redesign, collage portrait posters of its residents, editorial pieces, photography and web."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/2f5b2e114852657.Y3JvcCwxMzk5LDEwOTUsMCww.jpg",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/232a47114852657.6042ddda62280.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2d4d00114852657.6042ddda61a23.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f004ec114852657.6042ddda62bb9.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/cf64b2114852657.6042ddda6342c.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5e9f28114852657.6042ddda649e2.jpg"
      ],
      behance: "https://www.behance.net/gallery/114852657/Servicio-Social-de-Diseno-Fundacion-Amparo-San-Jos"
    },
    {
      id: "food-lettering",
      title: "Food Lettering: Culturas del Mundo",
      client: { es: "Proyecto académico de tipografía", en: "Academic typography project" },
      year: 2019, cats: ["lettering", "photo"], colour: "vermilion",
      tools: ["Photoshop", "Illustrator"],
      with: "Linamaría Vargas Luna",
      summary: {
        es: "España, Italia e Inglaterra contadas con su comida. Cada frase se compuso a mano con alimentos y utensilios reales de su cocina, y se fotografió para publicidad y redes sociales.",
        en: "Spain, Italy and England told through their food. Each phrase was laid out by hand with real ingredients and utensils from that country's kitchen, then photographed for advertising and social media."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/071fab76460761.Y3JvcCwzMzE1LDI1OTMsODQ1LDM2OQ.png",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7b52db76460761.5c6ad8301eff9.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/33756a76460761.5c6ad83021316.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/98c44c76460761.5c6ad8301f742.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c160ef76460761.5c6ad83020bea.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/56d42776460761.5c6ad83020194.jpg"
      ],
      behance: "https://www.behance.net/gallery/76460761/Food-Lettering-Culturas-del-Mundo"
    },
    {
      id: "invisible",
      title: "INVISIBLE",
      client: { es: "Historias del Rock Argentino · revista", en: "Stories of Argentine rock · magazine" },
      year: 2020, cats: ["editorial"], colour: "marigold",
      tools: [],
      summary: {
        es: "Diseño editorial de una revista sobre la historia del rock argentino, hecho en equipo.",
        en: "Editorial design for a magazine on the history of Argentine rock, made as a team."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/1c5792104967069.Y3JvcCw4NTIsNjY3LDczLDA.png",
      images: ["https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7e7140104967069.5f6e5288f3aef.jpg"],
      behance: "https://www.behance.net/gallery/104967069/INVISIBLE-Historias-del-Rock-Argentino"
    },
    {
      id: "postales-abue",
      title: "Postales para mi abue",
      client: { es: "Proyecto Magdalena", en: "The Magdalena project" },
      year: 2020, cats: ["illustration"], colour: "rose",
      tools: ["Photoshop"],
      summary: {
        es: "Dos postales en collage para llevar alegría a los abuelos: un homenaje a la vida y a la presencia de las personas mayores.",
        en: "Two collage postcards made to bring joy to grandparents: a tribute to life and to the presence of older people around us."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/8da2a2105300363.Y3JvcCwyMzYyLDE4NDcsMCwxMTQ1.png",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/288838105300363.5f75d69364dcb.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/13fedd105300363.5f75d6936542b.png"
      ],
      behance: "https://www.behance.net/gallery/105300363/Postales-para-mi-abue"
    },
    {
      id: "renacer",
      title: "RENACER",
      client: { es: "Un viaje a la infancia", en: "A trip back to childhood" },
      year: 2020, cats: ["photo", "social"], colour: "cobalt",
      tools: ["Photoshop", "Sony camera"],
      summary: {
        es: "Una mañana, la sala del Ancianato San José de Pasto amaneció llena de juguetes, máscaras, balones y pelucas. Las fotos retratan lo que sintieron sus residentes al ser niños otra vez.",
        en: "One morning the common room of the Ancianato San José care home in Pasto filled up with toys, masks, balls and wigs. The photos capture how its residents felt being children once more."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/67e557105299307.Y3JvcCwzNTI4LDI3NjAsNjkwLDA.jpg",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/cb2014105299307.5f75d1ff538a0.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/002099105299307.5f75d1ff55bed.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7aceb6105299307.5f75d1ff54769.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/760018105299307.5f75d1ff56153.jpg"
      ],
      behance: "https://www.behance.net/gallery/105299307/RENACER-Un-viaje-a-la-infancia"
    },
    {
      id: "esencias",
      title: "Esencias y memorias de un encierro",
      client: { es: "Ilustración y sonido", en: "Illustration and sound" },
      year: 2020, cats: ["illustration"], colour: "ink",
      tools: ["Illustrator", "Sony camera"],
      summary: {
        es: "Los sonidos de una casa en cuarentena, ilustrados: el carrito de la mazamorra, el cilantro al picarlo, el ronroneo de la gata, la nevera que suena a tormenta de nieve.",
        en: "The sounds of a house in lockdown, illustrated: the mazamorra cart in the street, chopping coriander, the cat purring, a fridge that sounds like a snowstorm."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/404/986e94102227743.Y3JvcCwzMDI2LDIzNjcsNTkxLDA.png",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/319645102227743.5f31d227d44c2.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9378d1102227743.5f31dc179b79f.png",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/87f2c6102227743.5f31dc179bea2.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ccda2d102227743.5f31dc1797a30.jpg"
      ],
      behance: "https://www.behance.net/gallery/102227743/Esencias-y-Memorias-de-un-encierro"
    },
    {
      id: "frankfurt",
      title: "FRANKFURT",
      client: { es: "Marca ciudad", en: "City brand" },
      year: 2019, cats: ["branding"], colour: "cobalt",
      tools: ["Illustrator"],
      summary: {
        es: "Identidad visual para la ciudad de Frankfurt: logotipo, tipografía y aplicaciones de marca.",
        en: "A visual identity for the city of Frankfurt: logotype, typography and brand applications."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/404/eb7f9276559987.Y3JvcCw0Nzg4LDM3NDUsMCw1MjE.jpg",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/22046e76559987.5c6d68f75e2e7.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c0c90d76559987.5c6d68f760507.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d05f2d76559987.5c6d68f75f805.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/128e8376559987.5c6d68f75efbf.jpg"
      ],
      behance: "https://www.behance.net/gallery/76559987/FRANKFURT-Marca-Ciudad"
    },
    {
      id: "fundacion-portafolio",
      title: "Portafolio de servicios",
      client: "Fundación Amparo San José",
      year: 2021, cats: ["editorial", "photo"], colour: "marigold",
      tools: ["InDesign", "Photoshop"],
      summary: {
        es: "El documento que la fundación presenta a otras empresas para hacerse visible: su historia, sus servicios y fotografías, diseñado durante mi práctica.",
        en: "The document the foundation shows other companies to make itself known: its history, services and photographs, designed during my internship."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/ddc72e114825867.Y3JvcCwxMjY1LDk5MCwxNSww.jpg",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/5f224c114825867.60425dd7ace9c.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d53cea114825867.60425dd7ac7ef.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/65f895114825867.60425dd7ae294.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/e579db114825867.60425dd7a8b88.jpg"
      ],
      behance: "https://www.behance.net/gallery/114825867/Fundacion-Amparo-Sn-Jos-Portafolio-de-Servicios"
    },
    {
      id: "quedate-en-casa",
      title: "¿Quédate en casa?",
      client: { es: "El otro rostro de la pandemia · video", en: "The other face of the pandemic · video" },
      year: 2020, cats: ["photo", "social"], colour: "ink",
      tools: ["Wondershare Filmora"],
      summary: {
        es: "Una pieza audiovisual en equipo que usa la ironía para preguntar qué significa \"quédate en casa\" para quien vive en la calle.",
        en: "A team video piece that uses irony to ask what \"stay at home\" means for people who live on the street."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/8e770b105302633.Y3JvcCw0MDkyLDMyMDEsMTAyMyww.png",
      images: [],
      behance: "https://www.behance.net/gallery/105302633/Qudate-en-casa-El-otro-rostro-de-la-pandemia"
    },
    {
      id: "pasto-sendero",
      title: "Pasto, sendero cultural",
      client: { es: "Rutas para visitar la ciudad", en: "Routes for visiting the city" },
      year: 2019, cats: ["editorial"], colour: "vermilion",
      tools: ["Illustrator"],
      summary: {
        es: "Una pieza editorial y publicitaria con rutas culturales para recorrer Pasto.",
        en: "An editorial and advertising piece mapping cultural routes through Pasto."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/404/24651f76461419.Y3JvcCwxMzUxLDEwNTYsMCwyNjA.jpg",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e9ed3876461419.5c6adbb3e897a.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/8dc77876461419.5c6adbb3e9408.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/df47d776461419.5c6adbb3ea926.jpg"
      ],
      behance: "https://www.behance.net/gallery/76461419/Pasto-sendero-cultural-Rutas-atractivas-para-visitar"
    },
    {
      id: "pictogramas",
      title: "Pictogramas",
      client: { es: "12 personajes con bigotes históricos", en: "12 figures with historic moustaches" },
      year: 2018, cats: ["illustration"], colour: "rose",
      tools: ["Illustrator"],
      summary: {
        es: "Un sistema de doce pictogramas de personajes históricos reconocibles por su bigote.",
        en: "A system of twelve pictograms of historical figures, each recognisable by their moustache."
      },
      cover: "https://mir-s3-cdn-cf.behance.net/projects/404/5de6f769966019.Y3JvcCwxMjAwLDkzOCwwLDIz.jpg",
      images: [
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/042bed69966019.5b9316f621649.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/80686569966019.5c6d5beb3aedc.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a2e8be69966019.5b9316f6252bc.jpg"
      ],
      behance: "https://www.behance.net/gallery/69966019/Pictogramas-12-personajes-con-bigotes-historicos"
    }
  ]
};
