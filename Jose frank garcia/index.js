document.addEventListener("DOMContentLoaded", () => {
    initFooterYear();
    initMobileNav();
    initCodePlayground();
    initCourseFilters();
    initSyllabusModal();
    initBillingToggle();
    initPlanSelection();
    initFaqAccordion();
    initEnrollForm();
});

/* ==========================================================================
   Año dinámico en el footer
   ========================================================================== */
function initFooterYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

/* ==========================================================================
   Menú móvil
   ========================================================================== */
function initMobileNav() {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

/* ==========================================================================
   Playground de código Java en el Hero
   ========================================================================== */
const CODE_SNIPPETS = {
    record: {
        status: "Listo para compilar con JDK 21",
        html: `<span class="tok-cm">// Java 21: Records + Pattern Matching</span>
<span class="tok-kw">public record</span> <span class="tok-type">Curso</span>(<span class="tok-type">String</span> nombre, <span class="tok-kw">int</span> horas) {}

<span class="tok-kw">void</span> main() {
  <span class="tok-kw">var</span> javaPro = <span class="tok-kw">new</span> <span class="tok-type">Curso</span>(<span class="tok-str">"Spring Boot 3"</span>, 64);
  <span class="tok-type">System</span>.out.println(<span class="tok-str">"Inscrito en: "</span> + javaPro.nombre());
}`,
        output: "$ java --enable-preview Main.java\n> Inscrito en: Spring Boot 3 (64h verificadas) ✔"
    },
    spring: {
        status: "Spring Boot 3.4 · Tomcat embebido :8080",
        html: `<span class="tok-anno">@RestController</span>
<span class="tok-anno">@RequestMapping</span>(<span class="tok-str">"/api/v1/cursos"</span>)
<span class="tok-kw">public class</span> <span class="tok-type">CursoController</span> {

  <span class="tok-anno">@GetMapping</span>(<span class="tok-str">"/{slug}"</span>)
  <span class="tok-kw">public</span> <span class="tok-type">ResponseEntity</span>&lt;<span class="tok-type">CursoDto</span>&gt; obtener(<span class="tok-anno">@PathVariable</span> <span class="tok-type">String</span> slug) {
    <span class="tok-kw">return</span> <span class="tok-type">ResponseEntity</span>.ok(service.buscarPorSlug(slug));
  }
}`,
        output: "$ curl -s localhost:8080/api/v1/cursos/java-21\n> 200 OK { \"curso\": \"Java 21 LTS\", \"nivel\": \"Pro\" } ✔"
    },
    streams: {
        status: "Streams API · Procesamiento declarativo",
        html: `<span class="tok-kw">var</span> certificados = estudiantes.stream()
  .filter(e -&gt; e.progreso() &gt;= 90)
  .map(<span class="tok-type">Estudiante</span>::nombreCompleto)
  .sorted()
  .toList();

<span class="tok-type">System</span>.out.println(<span class="tok-str">"Graduados: "</span> + certificados);`,
        output: "$ mvn -q exec:java\n> Graduados: [Camila Mendoza, Daniel Rojas, Laura Gómez] ✔"
    }
};

function initCodePlayground() {
    const codeDisplay = document.getElementById("codeDisplay");
    const codeOutputLabel = document.getElementById("codeOutputLabel");
    const terminalOutput = document.getElementById("terminalOutput");
    const runCodeBtn = document.getElementById("runCodeBtn");
    const tabs = document.querySelectorAll(".code-tab");

    if (!codeDisplay || !tabs.length) return;

    let activeKey = "record";

    function renderSnippet(key) {
        const snippet = CODE_SNIPPETS[key];
        if (!snippet) return;
        activeKey = key;
        codeDisplay.innerHTML = snippet.html;
        if (codeOutputLabel) codeOutputLabel.textContent = snippet.status;
        if (terminalOutput) {
            terminalOutput.classList.remove("is-open");
            terminalOutput.textContent = "";
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((t) => {
                t.classList.remove("is-active");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("is-active");
            tab.setAttribute("aria-selected", "true");
            renderSnippet(tab.dataset.snippet);
        });
    });

    if (runCodeBtn && terminalOutput) {
        runCodeBtn.addEventListener("click", () => {
            const snippet = CODE_SNIPPETS[activeKey];
            if (!snippet) return;
            terminalOutput.textContent = snippet.output;
            terminalOutput.classList.add("is-open");
        });
    }

    renderSnippet(activeKey);
}

/* ==========================================================================
   Filtro del catálogo de cursos
   ========================================================================== */
function initCourseFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const courseCards = document.querySelectorAll(".course-card");
    if (!filterButtons.length || !courseCards.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");

            courseCards.forEach((card) => {
                const matches = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-hidden", !matches);
            });
        });
    });
}

/* ==========================================================================
   Modal de temario detallado
   ========================================================================== */
const SYLLABUS_DATA = {
    "java-cero": {
        badge: "Nivel Principiante · 36 horas",
        title: "Java desde Cero: POO y Estructuras de Datos",
        summary: "Domina los cimientos de Java 21 con ejercicios prácticos desde la instalación hasta tu primera aplicación modular.",
        meta: "Incluye 45 ejercicios y proyecto bancario CLI",
        selectValue: "Java desde Cero",
        modules: [
            "Módulo 1: Sintaxis moderna, variables, tipos primitivos y control de flujo",
            "Módulo 2: Programación Orientada a Objetos, interfaces y Records",
            "Módulo 3: Colecciones (List, Set, Map), Genéricos y manejo de excepciones",
            "Módulo 4: Lambdas, Streams API, archivos NIO y proyecto final CLI"
        ]
    },
    "spring-boot": {
        badge: "Nivel Intermedio · 64 horas",
        title: "Spring Boot 3 & APIs REST Profesionales",
        summary: "Aprende a diseñar, asegurar y desplegar backends en producción siguiendo estándares usados en empresas tech.",
        meta: "Incluye API Marketplace desplegada con Docker",
        selectValue: "Spring Boot 3",
        modules: [
            "Módulo 1: Inyección de dependencias, Spring Web y validación de DTOs",
            "Módulo 2: Persistencia con Spring Data JPA, Hibernate y migraciones Flyway",
            "Módulo 3: Seguridad con Spring Security 6, JWT y control de roles",
            "Módulo 4: Documentación OpenAPI, manejo global de errores y Docker Compose"
        ]
    },
    "testing-java": {
        badge: "Nivel Intermedio · 30 horas",
        title: "Testing Profesional con JUnit 5, Mockito y Testcontainers",
        summary: "Escribe pruebas confiables que detectan errores antes de llegar a producción y automatiza tu pipeline CI.",
        meta: "Incluye suite completa con PostgreSQL real",
        selectValue: "Testing Profesional",
        modules: [
            "Módulo 1: Anatomía de un buen test, ciclo TDD y aserciones fluidas con AssertJ",
            "Módulo 2: Dobles de prueba, Mockito y tests parametrizados en JUnit 5",
            "Módulo 3: Pruebas de integración con @SpringBootTest y Testcontainers",
            "Módulo 4: Cobertura de código con JaCoCo y automatización en GitHub Actions"
        ]
    },
    microservicios: {
        badge: "Nivel Avanzado · 72 horas",
        title: "Microservicios Reactivos, Kafka y Cloud Native",
        summary: "Da el salto a arquitectura distribuida con comunicación basada en eventos, resiliencia y observabilidad.",
        meta: "Incluye 3 microservicios orquestados en Kubernetes",
        selectValue: "Microservicios",
        modules: [
            "Módulo 1: Arquitectura Hexagonal, Domain-Driven Design y límites de contexto",
            "Módulo 2: API Gateway, Circuit Breakers con Resilience4j y Service Discovery",
            "Módulo 3: Sistemas Event-Driven con Apache Kafka y patrón Saga / Outbox",
            "Módulo 4: Trazabilidad con OpenTelemetry, Prometheus, Grafana y Kubernetes"
        ]
    }
};

function initSyllabusModal() {
    const modal = document.getElementById("syllabusModal");
    const closeBtn = document.getElementById("closeModalBtn");
    const modalBadge = document.getElementById("modalBadge");
    const modalTitle = document.getElementById("modalTitle");
    const modalSummary = document.getElementById("modalSummary");
    const modalModules = document.getElementById("modalModules");
    const modalMeta = document.getElementById("modalMeta");
    const modalEnrollBtn = document.getElementById("modalEnrollBtn");
    const courseSelect = document.getElementById("courseSelect");
    const triggers = document.querySelectorAll(".open-syllabus");

    if (!modal || !triggers.length) return;

    function openModal(courseKey) {
        const data = SYLLABUS_DATA[courseKey];
        if (!data) return;

        modalBadge.textContent = data.badge;
        modalTitle.textContent = data.title;
        modalSummary.textContent = data.summary;
        modalMeta.textContent = data.meta;

        modalModules.replaceChildren();
        data.modules.forEach((modText) => {
            const li = document.createElement("li");
            li.textContent = modText;
            modalModules.appendChild(li);
        });

        modalEnrollBtn.dataset.targetCourse = data.selectValue;
        modal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    triggers.forEach((btn) => {
        btn.addEventListener("click", () => openModal(btn.dataset.course));
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) closeModal();
    });

    if (modalEnrollBtn) {
        modalEnrollBtn.addEventListener("click", () => {
            if (courseSelect && modalEnrollBtn.dataset.targetCourse) {
                courseSelect.value = modalEnrollBtn.dataset.targetCourse;
            }
            closeModal();
        });
    }
}

/* ==========================================================================
   Switch de precios (Pago único vs. Membresía Anual)
   ========================================================================== */
function initBillingToggle() {
    const toggle = document.getElementById("billingToggle");
    const monthlyLabel = document.getElementById("monthlyLabel");
    const annualLabel = document.getElementById("annualLabel");
    const priceValues = document.querySelectorAll(".plan-price strong");
    const periodLabels = document.querySelectorAll(".plan-price .period");

    if (!toggle) return;

    toggle.addEventListener("click", () => {
        const isAnnual = toggle.getAttribute("aria-checked") !== "true";
        toggle.setAttribute("aria-checked", String(isAnnual));

        if (monthlyLabel) monthlyLabel.classList.toggle("is-selected", !isAnnual);
        if (annualLabel) annualLabel.classList.toggle("is-selected", isAnnual);

        priceValues.forEach((el) => {
            el.textContent = isAnnual ? el.dataset.annual : el.dataset.single;
        });

        periodLabels.forEach((el) => {
            el.textContent = isAnnual ? el.dataset.annualPeriod : el.dataset.singlePeriod;
        });
    });
}

function initPlanSelection() {
    const planButtons = document.querySelectorAll(".select-plan");
    const courseSelect = document.getElementById("courseSelect");
    if (!planButtons.length || !courseSelect) return;

    planButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const plan = btn.dataset.plan;
            if (plan === "Carrera Java Pro" || plan === "Equipos") {
                courseSelect.value = plan;
            } else {
                courseSelect.value = "Java desde Cero";
            }
        });
    });
}

/* ==========================================================================
   Acordeón de preguntas frecuentes
   ========================================================================== */
function initFaqAccordion() {
    const questions = document.querySelectorAll(".faq-question");
    if (!questions.length) return;

    questions.forEach((btn) => {
        btn.addEventListener("click", () => {
            const expanded = btn.getAttribute("aria-expanded") === "true";
            const answer = btn.nextElementSibling;

            // Cierra los demás items para mantener la vista limpia
            questions.forEach((otherBtn) => {
                if (otherBtn !== btn) {
                    otherBtn.setAttribute("aria-expanded", "false");
                    if (otherBtn.nextElementSibling) {
                        otherBtn.nextElementSibling.hidden = true;
                    }
                }
            });

            btn.setAttribute("aria-expanded", String(!expanded));
            if (answer) answer.hidden = expanded;
        });
    });
}

/* ==========================================================================
   Validación y envío simulado del formulario
   ========================================================================== */
function initEnrollForm() {
    const form = document.getElementById("enrollForm");
    const feedback = document.getElementById("formFeedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        feedback.className = "form-feedback";

        const fullName = form.fullName.value.trim();
        const email = form.email.value.trim();
        const selectedCourse = form.courseSelect.value;

        if (fullName.length < 2) {
            feedback.textContent = "Por favor ingresa tu nombre completo.";
            feedback.classList.add("is-error");
            form.fullName.focus();
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            feedback.textContent = "Ingresa un correo electrónico válido para enviarte la clase gratuita.";
            feedback.classList.add("is-error");
            form.email.focus();
            return;
        }

        feedback.textContent = `¡Listo, ${fullName}! Enviamos la clase muestra y el temario de "${selectedCourse}" a ${email}.`;
        feedback.classList.add("is-success");
        form.reset();
    });
}
