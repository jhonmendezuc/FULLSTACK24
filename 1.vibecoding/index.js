// Datos de los fragmentos de código interactivos del Hero
const CODE_SNIPPETS = {
  records: {
    meta: "Records & Pattern Matching",
    raw: `// Java 21: Records inmutables y Switch Expressions
public record Course(String title, String level, int hours) {}

public class CatalogService {
    public static String recommend(Course course) {
        return switch (course.level()) {
            case "Principiante" -> "Empieza hoy con " + course.title();
            case "Intermedio"   -> "Domina APIs con " + course.title();
            default             -> "Nivel arquitectura: " + course.title();
        };
    }
}`,
    highlighted: `<span class="tok-comment">// Java 21: Records inmutables y Switch Expressions</span>
<span class="tok-keyword">public record</span> <span class="tok-type">Course</span>(<span class="tok-type">String</span> title, <span class="tok-type">String</span> level, <span class="tok-keyword">int</span> hours) {}

<span class="tok-keyword">public class</span> <span class="tok-type">CatalogService</span> {
    <span class="tok-keyword">public static</span> <span class="tok-type">String</span> recommend(<span class="tok-type">Course</span> course) {
        <span class="tok-keyword">return switch</span> (course.level()) {
            <span class="tok-keyword">case</span> <span class="tok-string">"Principiante"</span> -&gt; <span class="tok-string">"Empieza hoy con "</span> + course.title();
            <span class="tok-keyword">case</span> <span class="tok-string">"Intermedio"</span>   -&gt; <span class="tok-string">"Domina APIs con "</span> + course.title();
            <span class="tok-keyword">default</span>             -&gt; <span class="tok-string">"Nivel arquitectura: "</span> + course.title();
        };
    }
}`
  },
  spring: {
    meta: "Spring Boot 3 REST API",
    raw: `// Controlador REST moderno con Spring Boot 3
@RestController
@RequestMapping("/api/v1/courses")
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    @GetMapping
    public List<CourseDto> listAll() {
        return service.findPublishedCourses();
    }
}`,
    highlighted: `<span class="tok-comment">// Controlador REST moderno con Spring Boot 3</span>
<span class="tok-annotation">@RestController</span>
<span class="tok-annotation">@RequestMapping</span>(<span class="tok-string">"/api/v1/courses"</span>)
<span class="tok-keyword">public class</span> <span class="tok-type">CourseController</span> {

    <span class="tok-keyword">private final</span> <span class="tok-type">CourseService</span> service;

    <span class="tok-keyword">public</span> CourseController(<span class="tok-type">CourseService</span> service) {
        <span class="tok-keyword">this</span>.service = service;
    }

    <span class="tok-annotation">@GetMapping</span>
    <span class="tok-keyword">public</span> <span class="tok-type">List</span>&lt;<span class="tok-type">CourseDto</span>&gt; listAll() {
        <span class="tok-keyword">return</span> service.findPublishedCourses();
    }
}`
  },
  threads: {
    meta: "Project Loom · Virtual Threads",
    raw: `// Concurrencia masiva con Virtual Threads en Java 21
import java.util.concurrent.Executors;

public class VirtualThreadsDemo {
    public static void main(String[] args) {
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 1; i <= 10_000; i++) {
                int taskId = i;
                executor.submit(() -> processOrder(taskId));
            }
        }
    }
}`,
    highlighted: `<span class="tok-comment">// Concurrencia masiva con Virtual Threads en Java 21</span>
<span class="tok-keyword">import</span> java.util.concurrent.<span class="tok-type">Executors</span>;

<span class="tok-keyword">public class</span> <span class="tok-type">VirtualThreadsDemo</span> {
    <span class="tok-keyword">public static void</span> main(<span class="tok-type">String</span>[] args) {
        <span class="tok-keyword">try</span> (<span class="tok-keyword">var</span> executor = <span class="tok-type">Executors</span>.newVirtualThreadPerTaskExecutor()) {
            <span class="tok-keyword">for</span> (<span class="tok-keyword">int</span> i = 1; i &lt;= 10_000; i++) {
                <span class="tok-keyword">int</span> taskId = i;
                executor.submit(() -&gt; processOrder(taskId));
            }
        }
    }
}`
  }
};

// Catálogo de cursos de Java
const COURSES = [
  {
    id: "java-fundamentals",
    title: "Fundamentos de Java 21 desde Cero",
    level: "beginner",
    levelLabel: "Principiante",
    rating: "4.9",
    duration: "24 horas",
    projects: "4 proyectos",
    price: "$29",
    description: "Aprende la sintaxis moderna de Java, control de flujo, colecciones y manejo de excepciones con ejercicios guiados.",
    syllabus: [
      "Instalación de JDK 21 e IntelliJ IDEA",
      "Variables, tipos primitivos, Strings y operadores",
      "Programación Orientada a Objetos: clases, herencia e interfaces",
      "Records, Sealed Classes y Pattern Matching",
      "Proyecto final: Gestor de inventario por consola"
    ]
  },
  {
    id: "oop-collections",
    title: "POO Avanzada, Streams y Estructuras de Datos",
    level: "beginner",
    levelLabel: "Principiante",
    rating: "4.8",
    duration: "20 horas",
    projects: "3 proyectos",
    price: "$34",
    description: "Domina programación funcional en Java con Lambdas, Streams API, Optional y principios SOLID.",
    syllabus: [
      "Genéricos y Collections Framework a profundidad",
      "Expresiones Lambda e interfaces funcionales",
      "Transformación de datos con Streams API",
      "Principios SOLID y patrones de diseño esenciales",
      "Proyecto final: Motor de análisis de reportes CSV"
    ]
  },
  {
    id: "spring-boot-rest",
    title: "Spring Boot 3 y APIs REST Profesionales",
    level: "intermediate",
    levelLabel: "Intermedio",
    rating: "4.9",
    duration: "36 horas",
    projects: "5 proyectos",
    price: "$49",
    description: "Construye APIs escalables con Spring Web, Spring Data JPA, PostgreSQL, DTOs y documentación con OpenAPI.",
    syllabus: [
      "Inyección de dependencias y arquitectura en capas",
      "Diseño de endpoints REST y manejo global de errores",
      "Persistencia relacional con Hibernate, JPA y Flyway",
      "Autenticación y autorización con Spring Security y JWT",
      "Proyecto final: Backend completo de e-commerce"
    ]
  },
  {
    id: "testing-java",
    title: "Testing Profesional con JUnit 5 y Testcontainers",
    level: "intermediate",
    levelLabel: "Intermedio",
    rating: "4.9",
    duration: "18 horas",
    projects: "3 proyectos",
    price: "$39",
    description: "Escribe pruebas unitarias, de integración y de contrato que blinden tu código antes de llegar a producción.",
    syllabus: [
      "Fundamentos de JUnit 5, aserciones y ciclo de vida",
      "Dobles de prueba y simulación con Mockito",
      "Pruebas de integración reales con Testcontainers y Docker",
      "Cobertura de código y automatización en GitHub Actions",
      "Proyecto final: Suite de testing para API bancaria"
    ]
  },
  {
    id: "microservices-cloud",
    title: "Microservicios con Spring Cloud y Apache Kafka",
    level: "advanced",
    levelLabel: "Avanzado",
    rating: "5.0",
    duration: "42 horas",
    projects: "4 proyectos",
    price: "$69",
    description: "Diseña sistemas distribuidos resilientes con API Gateway, comunicación asíncrona, observabilidad y Docker.",
    syllabus: [
      "Arquitectura de microservicios y Domain-Driven Design",
      "API Gateway, Service Discovery y configuración centralizada",
      "Comunicación orientada a eventos con Apache Kafka",
      "Resiliencia con Resilience4j y trazabilidad con OpenTelemetry",
      "Proyecto final: Plataforma de pedidos distribuida"
    ]
  },
  {
    id: "jvm-concurrency",
    title: "Concurrencia Moderna y Rendimiento de la JVM",
    level: "advanced",
    levelLabel: "Avanzado",
    rating: "4.9",
    duration: "22 horas",
    projects: "3 proyectos",
    price: "$59",
    description: "Optimiza memoria, Garbage Collector y aprovecha Virtual Threads para aplicaciones de alta concurrencia.",
    syllabus: [
      "Modelo de memoria de la JVM y recolección de basura (G1, ZGC)",
      "CompletableFuture, locks y estructuras concurrentes",
      "Virtual Threads y Structured Concurrency en Java 21",
      "Profiling con Java Flight Recorder y VisualVM",
      "Proyecto final: Servicio de alta concurrencia optimizado"
    ]
  }
];

// Referencias a elementos del DOM
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const codeDisplay = document.getElementById("codeDisplay");
const codeMeta = document.getElementById("codeMeta");
const codeTabs = document.querySelectorAll(".code-tab");
const copyCodeBtn = document.getElementById("copyCodeBtn");
const coursesGrid = document.getElementById("coursesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const billingSwitch = document.getElementById("billingSwitch");
const monthlyLabel = document.getElementById("monthlyLabel");
const annualLabel = document.getElementById("annualLabel");
const priceAmounts = document.querySelectorAll(".price-amount");
const faqItems = document.querySelectorAll(".faq-item");
const signupForm = document.getElementById("signupForm");
const formFeedback = document.getElementById("formFeedback");
const currentYearEl = document.getElementById("currentYear");

// Referencias del modal de cursos
const courseModal = document.getElementById("courseModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalDismissBtn = document.getElementById("modalDismissBtn");
const modalEnrollBtn = document.getElementById("modalEnrollBtn");
const modalLevel = document.getElementById("modalLevel");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalMeta = document.getElementById("modalMeta");
const modalSyllabus = document.getElementById("modalSyllabus");

let activeSnippetKey = "records";

// Inicializa la aplicación al cargar el DOM
function initApp() {
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  renderCodeSnippet(activeSnippetKey);
  renderCourses("all");
  setupNavigation();
  setupCodeTabs();
  setupCourseFilters();
  setupBillingToggle();
  setupFaqAccordion();
  setupModalEvents();
  setupSignupForm();
}

// Configura el menú responsivo en dispositivos móviles
function setupNavigation() {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Muestra el fragmento de código seleccionado en el Hero
function renderCodeSnippet(key) {
  const snippet = CODE_SNIPPETS[key];
  if (!snippet) return;

  activeSnippetKey = key;
  codeDisplay.innerHTML = snippet.highlighted;
  codeMeta.textContent = snippet.meta;
}

// Configura las pestañas de código y el botón de copiado
function setupCodeTabs() {
  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      codeTabs.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderCodeSnippet(tab.dataset.snippet);
    });
  });

  copyCodeBtn.addEventListener("click", async () => {
    const snippet = CODE_SNIPPETS[activeSnippetKey];
    if (!snippet) return;

    try {
      await navigator.clipboard.writeText(snippet.raw);
      copyCodeBtn.textContent = "¡Copiado!";
      setTimeout(() => {
        copyCodeBtn.textContent = "Copiar";
      }, 1800);
    } catch {
      copyCodeBtn.textContent = "Error al copiar";
      setTimeout(() => {
        copyCodeBtn.textContent = "Copiar";
      }, 1800);
    }
  });
}

// Renderiza las tarjetas de cursos según el filtro de nivel
function renderCourses(levelFilter) {
  const filteredCourses =
    levelFilter === "all"
      ? COURSES
      : COURSES.filter((course) => course.level === levelFilter);

  coursesGrid.innerHTML = filteredCourses
    .map(
      (course) => `
      <article class="course-card">
        <div class="course-top">
          <span class="course-level-badge level-${course.level}">${course.levelLabel}</span>
          <span class="course-rating" aria-label="Valoración ${course.rating} de 5">★ ${course.rating}</span>
        </div>
        <h3 class="course-title">${course.title}</h3>
        <p class="course-desc">${course.description}</p>
        <div class="course-meta">
          <span>⏱ ${course.duration}</span>
          <span>💻 ${course.projects}</span>
        </div>
        <div class="course-footer">
          <span class="course-price">${course.price}</span>
          <button
            type="button"
            class="btn btn-outline btn-sm view-syllabus-btn"
            data-course-id="${course.id}"
          >
            Ver temario
          </button>
        </div>
      </article>
    `
    )
    .join("");

  coursesGrid.querySelectorAll(".view-syllabus-btn").forEach((button) => {
    button.addEventListener("click", () => {
      openCourseModal(button.dataset.courseId);
    });
  });
}

// Configura los botones de filtro del catálogo
function setupCourseFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderCourses(button.dataset.level);
    });
  });
}

// Abre el modal con la información detallada del curso
function openCourseModal(courseId) {
  const course = COURSES.find((item) => item.id === courseId);
  if (!course) return;

  modalLevel.textContent = course.levelLabel;
  modalLevel.className = `course-level-badge level-${course.level}`;
  modalTitle.textContent = course.title;
  modalDescription.textContent = course.description;
  modalMeta.innerHTML = `
    <span>⏱ ${course.duration}</span>
    <span>💻 ${course.projects}</span>
    <span>★ ${course.rating} / 5</span>
    <span>Inversión: ${course.price}</span>
  `;
  modalSyllabus.innerHTML = course.syllabus
    .map((topic) => `<li>${topic}</li>`)
    .join("");

  courseModal.classList.add("open");
  courseModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// Cierra el modal de detalles del curso
function closeCourseModal() {
  courseModal.classList.remove("open");
  courseModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setupModalEvents() {
  closeModalBtn.addEventListener("click", closeCourseModal);
  modalDismissBtn.addEventListener("click", closeCourseModal);
  modalEnrollBtn.addEventListener("click", closeCourseModal);

  courseModal.addEventListener("click", (event) => {
    if (event.target === courseModal) {
      closeCourseModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && courseModal.classList.contains("open")) {
      closeCourseModal();
    }
  });
}

// Configura el interruptor de precios mensual / anual
function setupBillingToggle() {
  billingSwitch.addEventListener("click", () => {
    const isAnnual = billingSwitch.getAttribute("aria-checked") === "true";
    const nextState = !isAnnual;

    billingSwitch.setAttribute("aria-checked", String(nextState));
    monthlyLabel.classList.toggle("active", !nextState);
    annualLabel.classList.toggle("active", nextState);

    priceAmounts.forEach((amountEl) => {
      amountEl.textContent = nextState
        ? amountEl.dataset.annual
        : amountEl.dataset.monthly;
    });
  });
}

// Configura el acordeón de preguntas frecuentes
function setupFaqAccordion() {
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-question");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

// Valida y procesa el formulario de clase gratuita
function setupSignupForm() {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("studentName");
    const emailInput = document.getElementById("studentEmail");
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      formFeedback.textContent = "Por favor, ingresa tu nombre completo.";
      formFeedback.className = "form-feedback error";
      nameInput.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      formFeedback.textContent = "Ingresa un correo electrónico válido.";
      formFeedback.className = "form-feedback error";
      emailInput.focus();
      return;
    }

    formFeedback.textContent = `¡Listo, ${name}! Enviamos el acceso a la clase gratuita a ${email}.`;
    formFeedback.className = "form-feedback success";
    signupForm.reset();
  });
}

document.addEventListener("DOMContentLoaded", initApp);
