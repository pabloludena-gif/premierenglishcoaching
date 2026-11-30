const app = document.querySelector("#app");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const inscriptionForm = "https://docs.google.com/forms/d/e/1FAIpQLSePWO77uQKZ2QQSTOQdJFltUUxLz18F1z3X3e1XPpkUxe1Cig/viewform?embedded=true";
const contactForm = "https://docs.google.com/forms/d/e/1FAIpQLSfHSaEVVCUvolLjmWtFHf1wVrZGiXl9PkLEtfdlDNH1G19Adw/viewform?embedded=true";

const ctaBand = `
  <section class="section cta-band">
    <div class="section-inner">
      <h2>Da el siguiente paso hoy</h2>
      <p>Reserva una sesión gratuita de 20 minutos y descubre cómo podemos ayudar a tu estudiante.</p>
      <a class="button button-gold" href="#agenda">Reservar una cita gratuita</a>
    </div>
  </section>`;

function pageHero(kicker, title, copy) {
  return `<section class="page-hero">
    <div class="page-hero-inner">
      <span class="section-kicker" style="color: #d7ad55">${kicker}</span>
      <h1>${title}</h1>
      <p>${copy}</p>
    </div>
  </section>`;
}

const pages = {
  inicio: `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-copy">
          <span class="eyebrow">Aprendizaje académico en inglés</span>
          <h1>Inglés académico con <em>claridad y confianza.</em></h1>
          <p class="hero-lead">Acompañamiento personalizado para estudiantes de 4.º a 10.º grado: comprensión lectora, escritura y tareas escolares.</p>
          <div class="hero-actions">
            <a class="button button-gold" href="#agenda">Reserva una cita gratuita</a>
            <a class="button button-outline" href="#servicios">Conoce nuestros planes</a>
          </div>
        </div>
      </div>
    </section>
    <section class="trust-bar">
      <div class="trust-inner">
        <div class="trust-item"><span class="trust-icon">✓</span>Sesiones individuales</div>
        <div class="trust-item"><span class="trust-icon">4–10</span>Grados escolares</div>
        <div class="trust-item"><span class="trust-icon">C1</span>Profesor con certificación avanzada</div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-head center">
          <span class="section-kicker">Nuestro enfoque</span>
          <h2>¿Por qué elegir Premier English Coaching?</h2>
        </div>
        <div class="card-grid">
          <article class="feature-card"><span class="feature-number">01</span><h3>Resultados rápidos y medibles</h3><p>Apoyo práctico orientado a mejorar calificaciones, comprensión lectora y calidad de escritura en pocas semanas.</p></article>
          <article class="feature-card"><span class="feature-number">02</span><h3>Método claro y estructurado</h3><p>El estudiante muestra su tarea, identifica la dificultad y juntos resolvemos paso a paso con explicaciones simples.</p></article>
          <article class="feature-card"><span class="feature-number">03</span><h3>Acompañamiento personalizado</h3><p>Cada estudiante trabaja de manera individual para resolver tareas, reforzar temas y avanzar a su propio ritmo.</p></article>
        </div>
      </div>
    </section>
    <section class="section mission">
      <div class="section-inner mission-grid">
        <article class="mission-card"><h3>Misión</h3><p>Ofrecer una enseñanza personalizada, estructurada y de alta calidad que ayude a cada estudiante a desarrollar habilidades académicas sólidas, hábitos de estudio eficaces y confianza en su proceso de aprendizaje.</p></article>
        <article class="mission-card"><h3>Visión</h3><p>Convertirnos en un referente educativo donde la excelencia académica, la constancia y el crecimiento personal formen estudiantes responsables, curiosos y preparados para cualquier desafío académico.</p></article>
      </div>
    </section>
    ${ctaBand}`,

  "sobre-mi": `
    ${pageHero("Conoce al fundador", "Sobre mí", "Enseñanza clara, estratégica y adaptada al ritmo de cada estudiante.")}
    <section class="section">
      <div class="section-inner split">
        <div class="portrait-card">
  <img
    src="./pablo-ludena.jpg"
    alt="Pablo Ludeña, fundador de Premier English Coaching"
    class="portrait-image"
  >
</div>
        <div>
          <span class="section-kicker">Pablo Ludeña</span>
          <h2 style="font-size:42px">Fundador de Premier English Coaching</h2>
          <p>Hola, soy Pablo Ludeña, fundador de Premier English Coaching, un servicio diseñado para ayudar a estudiantes de 1.º a 8.º grado a dominar el inglés académico con claridad, estructura y confianza.</p>
          <p>Cuento con una certificación oficial de nivel C1 Advanced, lo que me permite ofrecer una guía precisa, moderna y alineada con los estándares internacionales del idioma.</p>
          <div class="pillar-grid">
            <div class="pillar"><span class="pillar-number">1</span><div><h3>Aclarar el objetivo</h3><p>Comprender la tarea y definir qué necesita mejorar el estudiante.</p></div></div>
            <div class="pillar"><span class="pillar-number">2</span><div><h3>Construir habilidades</h3><p>Trabajar con métodos claros y práctica académica estructurada.</p></div></div>
            <div class="pillar"><span class="pillar-number">3</span><div><h3>Fortalecer la confianza</h3><p>Crear independencia, disciplina y seguridad al utilizar el inglés.</p></div></div>
          </div>
        </div>
      </div>
    </section>
    ${ctaBand}`,

  servicios: `
    ${pageHero("Planes personalizados", "Servicios de apoyo académico", "Sesiones individuales centradas en comprender las tareas, mejorar la escritura y avanzar con seguridad en clase.")}
    <section class="section">
      <div class="section-inner">
        <div class="section-head center">
          <span class="section-kicker">Nuestros planes</span>
          <h2>El acompañamiento adecuado para cada etapa</h2>
          <p class="section-lead">Nuestro servicio no consiste únicamente en hacer tareas: enseña a pensar, escribir y resolver ejercicios en inglés de forma clara y estructurada.</p>
        </div>
        <div class="plans-grid">
          <article class="plan"><span class="plan-grade">4.º a 6.º grado</span><h3>Plan Junior</h3><div class="plan-price"><strong>$45</strong><span>/ mes</span></div><ul><li>Sesión semanal de 30 minutos</li><li>Apoyo en vocabulario y comprensión</li><li>Organización de tareas escolares</li><li>Comunicación clara con la familia</li></ul><a class="button button-primary" href="#inscribete">Solicitar este plan</a></article>
          <article class="plan featured"><span class="plan-badge">Más elegido</span><span class="plan-grade">7.º a 8.º grado</span><h3>Plan Standard</h3><div class="plan-price"><strong>$55</strong><span>/ mes</span></div><ul><li>Sesión semanal de 60 minutos</li><li>Lectura y escritura académica</li><li>Resolución guiada de tareas</li><li>Seguimiento continuo del progreso</li></ul><a class="button button-gold" href="#inscribete">Solicitar este plan</a></article>
          <article class="plan"><span class="plan-grade">9.º a 10.º grado</span><h3>Plan Avanzado</h3><div class="plan-price"><strong>$65</strong><span>/ mes</span></div><ul><li>Sesión semanal de 60 minutos</li><li>Producción escrita avanzada</li><li>Análisis de textos y ejercicios</li><li>Estrategias de estudio y autonomía</li></ul><a class="button button-primary" href="#inscribete">Solicitar este plan</a></article>
        </div>
      </div>
    </section>
    ${ctaBand}`,

  inscribete: `
    ${pageHero("Solicitud de inscripción", "Inscríbete hoy", "Completa el formulario para indicarnos las necesidades, disponibilidad y grado escolar del estudiante.")}
    <section class="section"><div class="section-inner"><div class="embed-shell"><iframe class="form-frame" title="Formulario de Inscripción" src="${inscriptionForm}" loading="lazy"></iframe></div></div></section>
    ${ctaBand}`,

  agenda: `
    ${pageHero("Primera orientación", "Reserva / Agenda", "Selecciona una fecha disponible para una sesión gratuita de orientación de 20 minutos.")}
    <section class="section">
      <div class="section-inner">
        <div class="embed-shell calendar-frame" id="calendly-container">
          <iframe class="calendar-frame" title="Calendario de reservas" src="https://calendly.com/pabloludenaord30/sesion-de-prueba-gratuita-premier-english-coaching" loading="lazy"></iframe>
        </div>
      </div>
    </section>
    ${ctaBand}`,

  testimonios: `
    ${pageHero("Experiencias reales", "Testimonios y resultados", "Mejoras visibles y sostenidas en el desempeño académico de cada estudiante.")}
    <section class="section"><div class="section-inner">
      <div class="section-head center"><span class="section-kicker">Resultados</span><h2>Lo que las familias valoran</h2></div>
      <div class="benefit-grid">
        <div class="benefit"><span class="benefit-icon">01</span><div><h3>Avances claros</h3><p>Progreso en lectura, escritura y comprensión.</p></div></div>
        <div class="benefit"><span class="benefit-icon">02</span><div><h3>Explicaciones simples</h3><p>Orientación estructurada y adaptada al nivel del estudiante.</p></div></div>
        <div class="benefit"><span class="benefit-icon">03</span><div><h3>Mayor seguridad</h3><p>Menos frustración al completar tareas en inglés.</p></div></div>
        <div class="benefit"><span class="benefit-icon">04</span><div><h3>Acompañamiento constante</h3><p>Comunicación clara y rutinas de estudio consistentes.</p></div></div>
      </div>
    </div></section>
    ${ctaBand}`,

  recursos: `
    ${pageHero("Biblioteca gratuita", "Recursos", "Herramientas prácticas, guías y materiales elaborados para apoyar el aprendizaje en casa.")}
    <section class="section"><div class="section-inner">
      <div class="resource-grid">
        <article class="resource-card"><span class="resource-tag">PDF</span><h3>Fundamentos del inglés para 4.º a 6.º grado</h3><p>Apoyo fundamental para comenzar a desarrollar habilidades académicas en inglés.</p><a href="https://drive.google.com/file/d/1dYhpYBDvUu08MUEpEFFKnBmBuof4ZFJa/view?usp=sharing" target="_blank" rel="noopener">Abrir guía →</a></article>
        <article class="resource-card"><span class="resource-tag">PDF</span><h3>7.º a 8.º grado: consolidación y dominio básico</h3><p>Recursos para consolidar el aprendizaje y avanzar con mayor seguridad.</p><a href="https://drive.google.com/file/d/1lR2tz1A0ZW76u79rIPJ97oxBSt398Wao/view?usp=sharing" target="_blank" rel="noopener">Abrir guía →</a></article>
        <article class="resource-card"><span class="resource-tag">PDF</span><h3>9.º y 10.º grado: dominio académico avanzado</h3><p>Orientación para fortalecer habilidades académicas y preparación avanzada.</p><a href="https://drive.google.com/file/d/10J99EKTBccwH2kZUv5jEAia_tInE-uKj/view?usp=sharing" target="_blank" rel="noopener">Abrir guía →</a></article>
        <article class="resource-card"><span class="resource-tag">PDF</span><h3>Cómo ayudar con la tarea de inglés</h3><p>Una guía práctica para apoyar al estudiante sin generar confusión.</p><a href="https://drive.google.com/file/d/1ERs_-b2k4CaWvOmzOmmJ5TVNOUlSkpXU/view?usp=sharing" target="_blank" rel="noopener">Abrir guía →</a></article>
        <article class="resource-card"><span class="resource-tag">PDF</span><h3>Preparación para una clase online efectiva</h3><p>Claves para organizar el entorno, materiales y rutina antes de cada sesión.</p><a href="https://drive.google.com/file/d/1xqO1NkSt3fS5GSIJE44ZScQ_DKhNHOUD/view?usp=sharing" target="_blank" rel="noopener">Abrir guía →</a></article>
        <article class="resource-card"><span class="resource-tag">PDF</span><h3>Señales de necesidad de ayuda adicional</h3><p>Indicadores para reconocer cuándo tu hijo/a necesita apoyo adicional en inglés.</p><a href="https://drive.google.com/file/d/14_d69BaoJFoIFAwLDsvuTNlyBb9LMQMI/view?usp=sharing" target="_blank" rel="noopener">Abrir guía →</a></article>
      </div>
    </div></section>
    ${ctaBand}`,

  contacto: `
    ${pageHero("Estamos para ayudarte", "Contacto", "Comunícate conmigo a través del medio que te sea más cómodo o reserva una sesión gratuita de 20 minutos.")}
    <section class="section"><div class="section-inner contact-grid">
      <aside class="contact-card"><h3>Información de contacto</h3><a href="mailto:pabloludenaord30@gmail.com">pabloludenaord30@gmail.com</a><a href="https://wa.me/593998066799" target="_blank" rel="noopener">+593 99 806 6799</a><h3 style="margin-top:32px">Horario de atención</h3><p>Lunes a viernes<br>8:00 a. m. – 16:00 p. m.</p><p>Atención completamente online.</p></aside>
      <div class="embed-shell"><iframe class="form-frame" title="Formulario de Contacto" src="${contactForm}" loading="lazy"></iframe></div>
    </div></section>`,

  "preguntas-frecuentes": `
    ${pageHero("Resolvemos tus dudas", "Preguntas frecuentes", "Información esencial sobre nuestros planes, sesiones y proceso de inscripción.")}
    <section class="section"><div class="section-inner"><div class="faq-list">
      <div class="faq-item"><button class="faq-question" type="button"><span>¿Qué edades y grados atienden?</span><span>+</span></button><div class="faq-answer"><p>Atendemos estudiantes desde 1.º hasta 8.º grado, organizados en planes según su nivel escolar.</p></div></div>
      <div class="faq-item"><button class="faq-question" type="button"><span>¿Las sesiones son individuales?</span><span>+</span></button><div class="faq-answer"><p>Sí. Trabajamos con sesiones individuales para garantizar atención personalizada y un progreso constante.</p></div></div>
      <div class="faq-item"><button class="faq-question" type="button"><span>¿Cómo se realizan las clases?</span><span>+</span></button><div class="faq-answer"><p>Las sesiones se realizan en línea. El estudiante necesita una conexión estable, cámara, micrófono y materiales escolares.</p></div></div>
      <div class="faq-item"><button class="faq-question" type="button"><span>¿Qué incluye la sesión gratuita?</span><span>+</span></button><div class="faq-answer"><p>La sesión gratuita tiene una duración aproximada de 20 minutos para conocer las necesidades del estudiante y explicar el proceso.</p></div></div>
      <div class="faq-item"><button class="faq-question" type="button"><span>¿Hacen tareas escolares?</span><span>+</span></button><div class="faq-answer"><p>No se limitan a entregar respuestas. El acompañamiento guía al estudiante para comprender el ejercicio y desarrollar las habilidades necesarias.</p></div></div>
    </div></div></section>
    ${ctaBand}`,

  politicas: `
    ${pageHero("Información legal", "Políticas", "Consulta las condiciones aplicables a los servicios de Premier English Coaching.")}
    <section class="section"><div class="section-inner"><div class="policy-links">
      <a class="policy-link" href="#cancelacion">Política de Cancelación →</a>
      <a class="policy-link" href="#privacidad">Política de Privacidad →</a>
      <a class="policy-link" href="#terminos">Términos del Servicio →</a>
      <a class="policy-link" href="#pagos">Facturación y Pagos →</a>
    </div></div></section>`,

  cancelacion: `
    ${pageHero("Políticas", "Política de Cancelación", "Condiciones para garantizar una programación organizada y respetar el tiempo de todas las familias.")}
    <section class="section"><div class="section-inner policy-content">
      <h2>1. Cancelaciones con 24 horas de anticipación</h2><p>Dentro del período indicado, puedes cancelar o reagendar sin inconvenientes con al menos 24 horas antes de la sesión programada.</p>
      <h2>2. Cancelaciones tardías</h2><ul><li><strong>Sesiones gratuitas:</strong> se marcan como no completadas.</li><li><strong>Sesiones pagadas:</strong> no son reembolsables, pero pueden reagendarse una única vez si se notifica antes del inicio de la clase.</li></ul>
      <h2>3. Inasistencias</h2><p>Si el estudiante no se conecta dentro de los primeros 10 minutos, las sesiones gratuitas pierden su disponibilidad y las sesiones pagadas se consideran impartidas.</p>
      <h2>4. Llegadas tarde</h2><p>El tiempo perdido por tardanza no se recupera, para evitar retrasos con las siguientes sesiones.</p>
      <h2>5. Situaciones especiales</h2><p>Ante emergencias escolares o familiares, contacta al tutor para evaluar la situación con flexibilidad razonable.</p>
    </div></section>
    ${ctaBand}`,

  privacidad: `
    ${pageHero("Protección de datos", "Política de Privacidad", "Compromiso con la protección y el uso responsable de la información personal de cada familia.")}
    <section class="section"><div class="section-inner policy-content">
      <h2>Información que recolectamos</h2><ul><li>Nombre del representante y del estudiante</li><li>Correo electrónico y número de WhatsApp</li><li>Información académica necesaria para brindar el servicio</li><li>Horarios y sesiones reservadas</li></ul>
      <h2>Uso de la información</h2><p>Los datos se utilizan únicamente para agendar clases, enviar recordatorios, brindar seguimiento académico y procesar pagos o comprobantes cuando corresponda.</p>
      <h2>Protección de datos</h2><p>La información no se vende, comparte ni transfiere a terceros. Solo se utiliza en plataformas necesarias para operar el servicio, como Calendly, Zoom o Google Workspace.</p>
      <h2>Acceso y eliminación</h2><p>Puedes solicitar la modificación o eliminación de tu información escribiendo a pabloludenaord30@gmail.com.</p>
    </div></section>`,

  terminos: `
    ${pageHero("Condiciones del servicio", "Términos del Servicio", "Condiciones aplicables a las reservas y al apoyo académico ofrecido por Premier English Coaching.")}
    <section class="section"><div class="section-inner policy-content">
      <h2>1. Naturaleza del servicio</h2><p>Se ofrece apoyo académico en inglés para estudiantes de 1.º a 8.º grado en formato online y uno a uno.</p>
      <h2>2. Requisitos del estudiante</h2><ul><li>Conexión estable a internet</li><li>Equipo con cámara y micrófono</li><li>Cuaderno, lápiz y material relevante</li><li>Un espacio tranquilo para trabajar</li></ul>
      <h2>3. Pagos y puntualidad</h2><p>Las sesiones pagadas deben cancelarse antes del inicio del mes. El estudiante debe conectarse a tiempo y la política de cancelación se aplica a todas las reservas.</p>
      <h2>4. Alcance del servicio</h2><p>El acompañamiento académico no garantiza calificaciones específicas, pero ofrece un proceso claro, personalizado y orientado al desarrollo real de habilidades.</p>
      <h2>5. Conducta y modificaciones</h2><p>Tutor y estudiante deben mantener un ambiente respetuoso. Premier English Coaching se reserva el derecho de ajustar horarios, contenidos o políticas con aviso previo.</p>
    </div></section>
    ${ctaBand}`,

  pagos: `
    ${pageHero("Condiciones comerciales", "Facturación y Pagos", "Condiciones aplicables a todos los planes y servicios ofrecidos por Premier English Coaching.")}
    <section class="section"><div class="section-inner policy-content">
      <h2>Modalidad de facturación</h2><p>Todos los servicios se facturan mensualmente y por adelantado. El pago debe realizarse antes de la primera sesión del mes para reservar el horario del estudiante.</p>
      <h2>Precios por plan</h2><ul><li><strong>Plan Junior (1.º–3.º):</strong> $45 por sesión — 1 sesión semanal de 30 minutos</li><li><strong>Plan Standard (4.º–6.º):</strong> $55 por sesión — 1 sesión semanal de 60 minutos</li><li><strong>Plan Avanzado (7.º–8.º):</strong> $65 por sesión — 1 sesión semanal de 60 minutos</li></ul>
      <h2>Pagos atrasados</h2><p>Si el pago no se recibe antes de la primera sesión programada del mes, las clases no se impartirán ni se reservará el horario.</p>
      <h2>Sesiones perdidas y reprogramaciones</h2><p>Las sesiones a las que el estudiante no asista se consideran impartidas y se cobran, ya que el horario fue reservado. Las reprogramaciones requieren al menos 24 horas de anticipación y están sujetas a disponibilidad.</p>
    </div></section>
    ${ctaBand}`
};

function getRoute() {
  const route = location.hash.slice(1);
  return pages[route] ? route : "inicio";
}

function render() {
  const route = getRoute();
  app.innerHTML = pages[route];
  document.querySelectorAll(".main-nav a").forEach(link => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
  document.title = route === "inicio" ? "Premier English Coaching" : `${document.querySelector(".page-hero h1")?.textContent || "Premier English Coaching"} | Premier English Coaching`;
  window.scrollTo({ top: 0, behavior: "instant" });
  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const answer = button.nextElementSibling;
      const open = answer.style.maxHeight;
      document.querySelectorAll(".faq-answer").forEach(item => item.style.maxHeight = null);
      document.querySelectorAll(".faq-question span:last-child").forEach(icon => icon.textContent = "+");
      if (!open) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        button.querySelector("span:last-child").textContent = "−";
      }
    });
  });
  app.focus({ preventScroll: true });
}

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-open", open);
});

window.addEventListener("hashchange", render);
document.querySelector("#year").textContent = new Date().getFullYear();
render();
