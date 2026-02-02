export interface Week {
  id: number;
  title: string;
  description: string;
  concepts: string[];
  examples: string[];
  resources: { title: string; url: string }[];
  keyPoints: string[];
}

export interface Unit {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  weeks: Week[];
}

export const courseData: Unit[] = [
  {
    id: 1,
    title: "Unidad 1",
    subtitle: "Fundamentos de Arquitectura de Software",
    icon: "🏗️",
    color: "from-blue-600 to-cyan-500",
    weeks: [
      {
        id: 1,
        title: "Conceptos Fundamentales de Arquitectura de Software",
        description: "Analiza los conceptos fundamentales de la arquitectura de software, reconociendo su importancia en el desarrollo de sistemas eficientes",
        concepts: [
          "Arquitectura de Software: Es la estructura o estructuras de un sistema, que comprende elementos de software, las propiedades externamente visibles de esos elementos y las relaciones entre ellos (Bass, Clements & Kazman).",
          "Componentes: Unidades modulares de software que encapsulan funcionalidad y se comunican a través de interfaces bien definidas.",
          "Conectores: Mecanismos que permiten la comunicación, coordinación y cooperación entre componentes.",
          "Estilos Arquitectónicos: Patrones de organización estructural como capas, cliente-servidor, microservicios, pipes and filters.",
          "Atributos de Calidad: Características no funcionales como rendimiento, seguridad, disponibilidad, modificabilidad.",
          "Vistas Arquitectónicas: Diferentes perspectivas del sistema (lógica, física, de procesos, de desarrollo)."
        ],
        examples: [
          "Netflix: Arquitectura de microservicios con más de 700 servicios independientes que manejan millones de usuarios simultáneos.",
          "Amazon: Transición de monolito a SOA (Service-Oriented Architecture) que permitió escalar a nivel global.",
          "Spotify: Modelo de squads y tribes con arquitectura basada en microservicios y event-driven.",
          "GitHub: Arquitectura monolítica modular con Ruby on Rails que maneja millones de repositorios."
        ],
        resources: [
          { title: "Software Architecture in Practice - SEI", url: "https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=30264" },
          { title: "Martin Fowler - Software Architecture Guide", url: "https://martinfowler.com/architecture/" },
          { title: "IEEE 1471 - Architecture Description", url: "https://www.iso.org/standard/50508.html" },
          { title: "The C4 Model for Software Architecture", url: "https://c4model.com/" }
        ],
        keyPoints: [
          "La arquitectura es la base para el éxito o fracaso de un proyecto de software",
          "Las decisiones arquitectónicas son difíciles de cambiar una vez implementadas",
          "La arquitectura afecta directamente los atributos de calidad del sistema",
          "Un buen arquitecto debe balancear requisitos técnicos y de negocio"
        ]
      },
      {
        id: 2,
        title: "Estándares Internacionales de Arquitectura",
        description: "Estándares internacionales aplicables a la arquitectura de software, relacionándolos con casos prácticos",
        concepts: [
          "ISO/IEC 42010: Estándar internacional para la descripción de arquitecturas de sistemas y software.",
          "TOGAF (The Open Group Architecture Framework): Marco de trabajo empresarial para diseño, planificación, implementación y gobierno de arquitecturas.",
          "IEEE 1471/ISO 42010: Define términos y conceptos relacionados con la descripción arquitectónica.",
          "ArchiMate: Lenguaje de modelado de arquitectura empresarial abierto e independiente.",
          "Zachman Framework: Marco conceptual para arquitectura empresarial que organiza artefactos en una matriz.",
          "CMMI (Capability Maturity Model Integration): Modelo de madurez para desarrollo de software."
        ],
        examples: [
          "Gobierno de España: Implementación de TOGAF para la transformación digital de servicios públicos.",
          "Banco Santander: Uso de ArchiMate para documentar su arquitectura empresarial global.",
          "NASA: Aplicación de IEEE 1471 en sistemas de misión crítica para exploración espacial.",
          "Siemens: Adopción de Zachman Framework para gestión de arquitectura en múltiples divisiones."
        ],
        resources: [
          { title: "ISO/IEC/IEEE 42010:2011", url: "https://www.iso.org/standard/50508.html" },
          { title: "TOGAF Standard", url: "https://www.opengroup.org/togaf" },
          { title: "ArchiMate Specification", url: "https://www.opengroup.org/archimate-forum/archimate-overview" },
          { title: "Zachman International", url: "https://www.zachman.com/" }
        ],
        keyPoints: [
          "Los estándares proporcionan un lenguaje común entre stakeholders",
          "Facilitan la comunicación y documentación de decisiones arquitectónicas",
          "Permiten evaluación objetiva de arquitecturas",
          "Son requisito en proyectos gubernamentales y de gran escala"
        ]
      },
      {
        id: 3,
        title: "Diseño de Propuestas Arquitectónicas",
        description: "Diseña una propuesta arquitectónica para un sistema de software, aplicando principios y estándares reconocidos",
        concepts: [
          "ADD (Attribute-Driven Design): Método de diseño que usa atributos de calidad como drivers principales.",
          "ADR (Architecture Decision Records): Documentación de decisiones arquitectónicas importantes.",
          "Principio de Separación de Concerns: División del sistema en partes distintas con mínima superposición.",
          "Principio de Modularidad: Organización del software en módulos independientes y cohesivos.",
          "Trade-off Analysis: Evaluación de compromisos entre diferentes atributos de calidad.",
          "Architectural Spike: Prototipo técnico para validar decisiones arquitectónicas de alto riesgo."
        ],
        examples: [
          "E-commerce Platform: Diseño de arquitectura de 3 capas con balanceador de carga y base de datos distribuida.",
          "Sistema Bancario: Arquitectura SOA con ESB para integración de sistemas legacy y modernos.",
          "Red Social: Diseño event-driven con CQRS para manejo de millones de publicaciones diarias.",
          "IoT Platform: Arquitectura basada en microservicios con message brokers para procesamiento de sensores."
        ],
        resources: [
          { title: "Documenting Software Architectures - SEI", url: "https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=30386" },
          { title: "Architecture Decision Records", url: "https://adr.github.io/" },
          { title: "ADD 3.0 Method", url: "https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=436536" },
          { title: "Software Architecture Document Template", url: "https://arc42.org/" }
        ],
        keyPoints: [
          "El diseño debe ser guiado por requisitos de calidad específicos",
          "Documentar decisiones y sus razones es crucial para mantenibilidad",
          "Los prototipos ayudan a validar decisiones de alto riesgo tempranamente",
          "La propuesta debe ser comunicable a todos los stakeholders"
        ]
      },
      {
        id: 4,
        title: "Evaluación de Arquitecturas",
        description: "Evalúa la arquitectura propuesta mediante criterios de calidad como escalabilidad, mantenibilidad y seguridad",
        concepts: [
          "ATAM (Architecture Tradeoff Analysis Method): Método de evaluación que identifica riesgos y trade-offs.",
          "SAAM (Software Architecture Analysis Method): Análisis basado en escenarios de modificabilidad.",
          "Escalabilidad Horizontal: Capacidad de añadir más instancias para manejar carga.",
          "Escalabilidad Vertical: Capacidad de aumentar recursos de instancias existentes.",
          "Mantenibilidad: Facilidad para modificar, corregir y adaptar el sistema.",
          "OWASP Top 10: Principales vulnerabilidades de seguridad en aplicaciones web."
        ],
        examples: [
          "Evaluación ATAM de Twitter: Análisis de trade-offs entre consistencia y disponibilidad en timeline.",
          "SAAM en sistema ERP: Evaluación de escenarios de modificación para nuevos módulos fiscales.",
          "Audit de seguridad en fintech: Aplicación de OWASP para identificar vulnerabilidades críticas.",
          "Stress testing de e-commerce: Evaluación de escalabilidad durante eventos de alto tráfico (Black Friday)."
        ],
        resources: [
          { title: "ATAM: Evaluating Software Architectures", url: "https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=513908" },
          { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
          { title: "ISO 25010 - Quality Model", url: "https://iso25000.com/index.php/en/iso-25000-standards/iso-25010" },
          { title: "Architecture Reviews Guide", url: "https://docs.microsoft.com/en-us/azure/architecture/framework/" }
        ],
        keyPoints: [
          "La evaluación debe realizarse antes de la implementación completa",
          "Los escenarios de calidad son clave para evaluación efectiva",
          "Identificar trade-offs ayuda a tomar decisiones informadas",
          "La seguridad debe evaluarse desde las primeras fases del diseño"
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Unidad 2",
    subtitle: "Programación Orientada a Objetos en Arquitectura",
    icon: "🎯",
    color: "from-indigo-600 to-purple-500",
    weeks: [
      {
        id: 5,
        title: "Principios de POO en Diseño Arquitectónico",
        description: "Analiza los principios de la Programación Orientada a Objetos (POO) y su aplicación en el diseño arquitectónico de software",
        concepts: [
          "SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
          "Encapsulamiento: Ocultar detalles de implementación exponiendo solo interfaces públicas.",
          "Herencia: Mecanismo para crear nuevas clases basadas en clases existentes.",
          "Polimorfismo: Capacidad de objetos de diferentes clases de responder al mismo mensaje.",
          "Abstracción: Modelado de conceptos esenciales ignorando detalles no relevantes.",
          "Composición sobre Herencia: Preferir la composición de objetos sobre la herencia de clases."
        ],
        examples: [
          "Spring Framework: Uso extensivo de Dependency Inversion para inyección de dependencias.",
          "Java Collections: Aplicación de Interface Segregation con interfaces específicas (List, Set, Queue).",
          "Strategy Pattern: Polimorfismo aplicado en algoritmos de ordenamiento intercambiables.",
          "Repository Pattern: Abstracción de acceso a datos con Single Responsibility."
        ],
        resources: [
          { title: "SOLID Principles - Robert C. Martin", url: "https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html" },
          { title: "Design Patterns - Gang of Four", url: "https://refactoring.guru/design-patterns" },
          { title: "Clean Architecture - Uncle Bob", url: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html" },
          { title: "Object-Oriented Software Construction", url: "https://www.amazon.com/Object-Oriented-Software-Construction-Book-CD-ROM/dp/0136291554" }
        ],
        keyPoints: [
          "SOLID proporciona guías fundamentales para código mantenible",
          "La composición ofrece más flexibilidad que la herencia",
          "Las interfaces definen contratos que permiten desacoplamiento",
          "Los principios POO son la base de patrones de diseño modernos"
        ]
      },
      {
        id: 6,
        title: "Modelado con Diagramas Orientados a Objetos",
        description: "Modela la arquitectura del software utilizando diagramas orientados a objetos que representen la estructura y comportamiento del sistema",
        concepts: [
          "UML (Unified Modeling Language): Lenguaje estándar para modelado de sistemas de software.",
          "Diagrama de Clases: Representa la estructura estática mostrando clases, atributos, métodos y relaciones.",
          "Diagrama de Secuencia: Muestra interacciones entre objetos en un escenario específico.",
          "Diagrama de Estados: Describe el ciclo de vida de un objeto a través de sus estados.",
          "Diagrama de Componentes: Representa la organización física del sistema en componentes.",
          "Diagrama de Despliegue: Muestra la configuración de nodos de procesamiento y componentes."
        ],
        examples: [
          "Sistema de Reservas: Diagrama de clases con Hotel, Habitación, Reserva y Cliente.",
          "Carrito de Compras: Diagrama de secuencia del proceso de checkout.",
          "Máquina de Estados de Pedido: Estados Pendiente, Procesando, Enviado, Entregado.",
          "Arquitectura de Microservicios: Diagrama de componentes de e-commerce distribuido."
        ],
        resources: [
          { title: "UML 2.5.1 Specification", url: "https://www.omg.org/spec/UML/2.5.1/About-UML/" },
          { title: "PlantUML - Diagramas como código", url: "https://plantuml.com/" },
          { title: "Lucidchart UML Guide", url: "https://www.lucidchart.com/pages/uml-diagram" },
          { title: "Visual Paradigm UML Tutorial", url: "https://www.visual-paradigm.com/guide/uml-unified-modeling-language/" }
        ],
        keyPoints: [
          "UML es el estándar de facto para documentación arquitectónica",
          "Diferentes diagramas capturan diferentes aspectos del sistema",
          "Los diagramas facilitan comunicación entre equipos técnicos y de negocio",
          "Herramientas modernas permiten generar código desde diagramas"
        ]
      },
      {
        id: 7,
        title: "Implementación de Componentes POO",
        description: "Implementa componentes arquitectónicos utilizando POO en un entorno de desarrollo, validando su funcionalidad",
        concepts: [
          "Factory Pattern: Encapsula la creación de objetos delegando a subclases.",
          "Singleton Pattern: Garantiza una única instancia de una clase con acceso global.",
          "Observer Pattern: Define dependencia uno-a-muchos para notificación de cambios.",
          "Adapter Pattern: Permite que interfaces incompatibles trabajen juntas.",
          "Facade Pattern: Proporciona interfaz simplificada a un subsistema complejo.",
          "Dependency Injection: Técnica para lograr Inversión de Control entre clases."
        ],
        examples: [
          "Logger Factory: Implementación de Factory para diferentes tipos de logging (File, Console, Cloud).",
          "Connection Pool: Singleton para gestión eficiente de conexiones a base de datos.",
          "Event System: Observer para notificaciones en tiempo real en aplicación de chat.",
          "Legacy Integration: Adapter para conectar sistema moderno con API antigua SOAP."
        ],
        resources: [
          { title: "Refactoring Guru - Design Patterns", url: "https://refactoring.guru/design-patterns" },
          { title: "Head First Design Patterns", url: "https://www.oreilly.com/library/view/head-first-design/9781492077992/" },
          { title: "Spring Dependency Injection", url: "https://docs.spring.io/spring-framework/docs/current/reference/html/core.html" },
          { title: "TypeScript Design Patterns", url: "https://www.patterns.dev/" }
        ],
        keyPoints: [
          "Los patrones de diseño resuelven problemas recurrentes de manera probada",
          "La inyección de dependencias facilita testing y modularidad",
          "Cada patrón tiene trade-offs que deben evaluarse",
          "El código debe seguir convenciones del equipo y framework"
        ]
      },
      {
        id: 8,
        title: "Evaluación de Arquitectura POO",
        description: "Evalúa la arquitectura implementada mediante criterios de calidad como reutilización, mantenibilidad y escalabilidad",
        concepts: [
          "Code Coverage: Porcentaje de código cubierto por pruebas automatizadas.",
          "Cyclomatic Complexity: Métrica que mide la complejidad del flujo de control.",
          "Coupling: Grado de interdependencia entre módulos (debe ser bajo).",
          "Cohesion: Grado en que elementos de un módulo están relacionados (debe ser alto).",
          "Technical Debt: Costo futuro de tomar atajos en desarrollo presente.",
          "Code Smells: Indicadores de problemas potenciales en el código."
        ],
        examples: [
          "SonarQube Analysis: Evaluación automática de calidad en proyecto Java empresarial.",
          "Refactoring Legacy: Reducción de complejidad ciclomática de método de 45 a 8.",
          "Microservices Split: Evaluación de acoplamiento para identificar boundaries de servicios.",
          "Code Review Metrics: Implementación de métricas de calidad en proceso de PR."
        ],
        resources: [
          { title: "SonarQube Documentation", url: "https://docs.sonarqube.org/latest/" },
          { title: "Clean Code - Robert C. Martin", url: "https://www.oreilly.com/library/view/clean-code-a/9780136083238/" },
          { title: "Code Complete - Steve McConnell", url: "https://www.oreilly.com/library/view/code-complete-2nd/0735619670/" },
          { title: "Refactoring - Martin Fowler", url: "https://refactoring.com/" }
        ],
        keyPoints: [
          "Las métricas objetivas complementan revisiones de código manuales",
          "La deuda técnica debe gestionarse activamente",
          "Alto acoplamiento dificulta cambios y testing",
          "La calidad del código impacta directamente en costos de mantenimiento"
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Unidad 3",
    subtitle: "Comunicación entre Arquitecturas",
    icon: "🔗",
    color: "from-blue-500 to-teal-400",
    weeks: [
      {
        id: 9,
        title: "Fundamentos de Comunicación entre Arquitecturas",
        description: "Analiza los fundamentos de la comunicación entre arquitecturas de software, identificando los tipos, protocolos y mecanismos de transmisión de datos",
        concepts: [
          "API (Application Programming Interface): Contrato que define cómo los componentes de software interactúan.",
          "REST (Representational State Transfer): Estilo arquitectónico para sistemas distribuidos basado en HTTP.",
          "GraphQL: Lenguaje de consultas para APIs que permite solicitar datos específicos.",
          "gRPC: Framework RPC de alto rendimiento que usa Protocol Buffers.",
          "WebSockets: Protocolo que permite comunicación bidireccional persistente.",
          "Message Queues: Sistemas de mensajería asíncrona como RabbitMQ, Kafka."
        ],
        examples: [
          "Twitter API: REST API pública con rate limiting y OAuth para autenticación.",
          "GitHub GraphQL API: Permite consultas flexibles reduciendo over-fetching.",
          "Google Services: Uso interno de gRPC para comunicación entre microservicios.",
          "Slack: WebSockets para mensajes en tiempo real con fallback a polling."
        ],
        resources: [
          { title: "REST API Design Best Practices", url: "https://restfulapi.net/" },
          { title: "GraphQL Official Documentation", url: "https://graphql.org/learn/" },
          { title: "gRPC Documentation", url: "https://grpc.io/docs/" },
          { title: "WebSocket API - MDN", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API" }
        ],
        keyPoints: [
          "REST es el estándar más común para APIs públicas",
          "GraphQL reduce over-fetching y under-fetching de datos",
          "gRPC ofrece mejor rendimiento para comunicación interna",
          "La elección depende de requisitos de latencia y complejidad"
        ]
      },
      {
        id: 10,
        title: "Diseño de Modelos de Comunicación",
        description: "Diseña un modelo de comunicación entre arquitecturas utilizando técnicas de transmisión de datos y estándares internacionales",
        concepts: [
          "Event-Driven Architecture: Arquitectura basada en producción, detección y reacción a eventos.",
          "CQRS (Command Query Responsibility Segregation): Separación de operaciones de lectura y escritura.",
          "Event Sourcing: Almacenamiento del estado como secuencia de eventos.",
          "Saga Pattern: Manejo de transacciones distribuidas mediante secuencia de transacciones locales.",
          "API Gateway: Punto de entrada único que enruta requests a microservicios.",
          "Service Mesh: Capa de infraestructura para comunicación service-to-service."
        ],
        examples: [
          "Uber: Event-driven para tracking de viajes en tiempo real con Apache Kafka.",
          "Banco Digital: CQRS para separar consultas de saldo de transacciones.",
          "Sistema de Pedidos: Event Sourcing para auditoría completa de cambios.",
          "Netflix Zuul: API Gateway que maneja millones de requests por segundo."
        ],
        resources: [
          { title: "Event-Driven Architecture - Martin Fowler", url: "https://martinfowler.com/articles/201701-event-driven.html" },
          { title: "CQRS Pattern - Microsoft", url: "https://docs.microsoft.com/en-us/azure/architecture/patterns/cqrs" },
          { title: "Saga Pattern Guide", url: "https://microservices.io/patterns/data/saga.html" },
          { title: "Istio Service Mesh", url: "https://istio.io/latest/docs/concepts/what-is-istio/" }
        ],
        keyPoints: [
          "Event-driven permite desacoplamiento temporal entre servicios",
          "CQRS optimiza lecturas y escrituras de forma independiente",
          "Las sagas manejan consistencia eventual en sistemas distribuidos",
          "API Gateway centraliza cross-cutting concerns como autenticación"
        ]
      },
      {
        id: 11,
        title: "Implementación de Mecanismos de Comunicación",
        description: "Implementa mecanismos de comunicación entre arquitecturas en un entorno de desarrollo, validando su funcionalidad",
        concepts: [
          "Apache Kafka: Plataforma de streaming distribuido para pipelines de datos en tiempo real.",
          "RabbitMQ: Message broker que implementa AMQP (Advanced Message Queuing Protocol).",
          "Redis Pub/Sub: Sistema de mensajería ligero usando Redis como broker.",
          "AWS SNS/SQS: Servicios gestionados de notificaciones y colas en la nube.",
          "Circuit Breaker: Patrón de resiliencia que previene cascadas de fallos.",
          "Retry Pattern: Estrategias de reintento para manejo de fallos transitorios."
        ],
        examples: [
          "LinkedIn: Kafka para procesamiento de trillones de mensajes diarios.",
          "Booking.com: RabbitMQ para comunicación asíncrona entre microservicios.",
          "Twitch: Redis Pub/Sub para chat en tiempo real con millones de usuarios.",
          "Netflix Hystrix: Circuit Breaker para resiliencia en arquitectura de microservicios."
        ],
        resources: [
          { title: "Apache Kafka Documentation", url: "https://kafka.apache.org/documentation/" },
          { title: "RabbitMQ Tutorials", url: "https://www.rabbitmq.com/getstarted.html" },
          { title: "Redis Pub/Sub", url: "https://redis.io/docs/manual/pubsub/" },
          { title: "Circuit Breaker Pattern", url: "https://martinfowler.com/bliki/CircuitBreaker.html" }
        ],
        keyPoints: [
          "Kafka es ideal para streaming de datos de alto volumen",
          "RabbitMQ es excelente para patrones de mensajería tradicionales",
          "Circuit breakers son esenciales para sistemas resilientes",
          "La observabilidad es crucial para debugging de sistemas distribuidos"
        ]
      },
      {
        id: 12,
        title: "Evaluación de Comunicación entre Arquitecturas",
        description: "Evalúa la eficiencia y seguridad de los métodos de comunicación utilizados entre arquitecturas, proponiendo mejoras",
        concepts: [
          "Latencia: Tiempo que tarda un mensaje en viajar del origen al destino.",
          "Throughput: Cantidad de mensajes procesados por unidad de tiempo.",
          "TLS/SSL: Protocolos criptográficos para comunicación segura.",
          "OAuth 2.0: Framework de autorización para acceso delegado.",
          "JWT (JSON Web Tokens): Tokens para transmisión segura de claims.",
          "API Rate Limiting: Control de frecuencia de requests para protección."
        ],
        examples: [
          "Optimización de Latencia: Reducción de 200ms a 50ms con gRPC vs REST.",
          "Seguridad en Banking API: Implementación de mTLS para comunicación interna.",
          "Auth0 Integration: OAuth 2.0 + OIDC para autenticación federada.",
          "Cloudflare Rate Limiting: Protección contra DDoS en API pública."
        ],
        resources: [
          { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
          { title: "OAuth 2.0 Specification", url: "https://oauth.net/2/" },
          { title: "JWT.io", url: "https://jwt.io/introduction" },
          { title: "Google API Design Guide", url: "https://cloud.google.com/apis/design" }
        ],
        keyPoints: [
          "La seguridad en APIs debe ser por diseño, no añadida después",
          "El monitoreo de latencia y throughput es esencial para SLAs",
          "Rate limiting protege tanto servicios como experiencia de usuario",
          "mTLS proporciona autenticación bidireccional en comunicación interna"
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Unidad 4",
    subtitle: "Frameworks de Arquitectura de Software",
    icon: "⚡",
    color: "from-sky-500 to-blue-600",
    weeks: [
      {
        id: 13,
        title: "Fundamentos de Frameworks Arquitectónicos",
        description: "Investiga los fundamentos de los frameworks de arquitectura de software y su relación con los estándares internacionales",
        concepts: [
          "Framework vs Library: Framework invierte el control, library es invocada por el código.",
          "Inversion of Control (IoC): El framework controla el flujo de ejecución, no el desarrollador.",
          "Convention over Configuration: Preferencia de convenciones predefinidas sobre configuración.",
          "Scaffolding: Generación automática de código base siguiendo patrones establecidos.",
          "Hot Reloading: Recarga de módulos sin reiniciar la aplicación completa.",
          "Middleware: Componentes que procesan requests/responses en un pipeline."
        ],
        examples: [
          "Ruby on Rails: Convention over Configuration que revolucionó desarrollo web.",
          "Spring Boot: Auto-configuración que reduce boilerplate en aplicaciones Java.",
          "Next.js: Framework React con SSR, routing automático y API routes.",
          "Django: Batteries-included framework Python con ORM y admin integrado."
        ],
        resources: [
          { title: "Spring Framework Documentation", url: "https://spring.io/projects/spring-framework" },
          { title: "Ruby on Rails Guides", url: "https://guides.rubyonrails.org/" },
          { title: "Next.js Documentation", url: "https://nextjs.org/docs" },
          { title: "Django Documentation", url: "https://docs.djangoproject.com/" }
        ],
        keyPoints: [
          "Los frameworks imponen estructura que guía decisiones arquitectónicas",
          "IoC facilita testing y modularidad del código",
          "La elección del framework impacta el ciclo de vida del proyecto",
          "Frameworks maduros tienen ecosistemas ricos de plugins y extensiones"
        ]
      },
      {
        id: 14,
        title: "Selección de Frameworks",
        description: "Selecciona un framework adecuado para un proyecto de software, justificando su elección en función de los requisitos técnicos y normativos",
        concepts: [
          "Technology Radar: Evaluación sistemática de tecnologías (ThoughtWorks).",
          "Total Cost of Ownership (TCO): Costo total incluyendo desarrollo, mantenimiento y training.",
          "Community & Ecosystem: Tamaño y actividad de la comunidad, disponibilidad de recursos.",
          "Performance Benchmarks: Comparación objetiva de rendimiento entre opciones.",
          "Learning Curve: Tiempo necesario para que el equipo sea productivo.",
          "Long-term Support (LTS): Garantía de soporte y actualizaciones a largo plazo."
        ],
        examples: [
          "Startup Tech Stack: Node.js + Express para MVP rápido con equipo JavaScript.",
          "Enterprise Banking: Spring Boot con soporte corporativo y cumplimiento regulatorio.",
          "Real-time Gaming: Elixir/Phoenix para alta concurrencia con mínimos recursos.",
          "ML Platform: FastAPI para APIs de modelos con documentación automática OpenAPI."
        ],
        resources: [
          { title: "ThoughtWorks Technology Radar", url: "https://www.thoughtworks.com/radar" },
          { title: "Stack Overflow Survey", url: "https://insights.stackoverflow.com/survey" },
          { title: "TechEmpower Web Framework Benchmarks", url: "https://www.techempower.com/benchmarks/" },
          { title: "GitHub Trends", url: "https://github.com/trending" }
        ],
        keyPoints: [
          "La decisión debe basarse en requisitos específicos del proyecto",
          "Considerar habilidades existentes del equipo reduce riesgos",
          "El ecosistema y comunidad determinan disponibilidad de soluciones",
          "Evaluar roadmap del framework para evitar tecnologías en declive"
        ]
      },
      {
        id: 15,
        title: "Diseño con Framework Seleccionado",
        description: "Diseña la arquitectura del software utilizando el framework seleccionado, aplicando principios de diseño y normas internacionales",
        concepts: [
          "Hexagonal Architecture (Ports & Adapters): Aislamiento del dominio de infraestructura.",
          "Clean Architecture: Capas concéntricas con dependencias hacia el centro.",
          "Domain-Driven Design (DDD): Diseño centrado en el dominio de negocio.",
          "Bounded Contexts: Límites explícitos donde un modelo de dominio aplica.",
          "Aggregates: Clusters de objetos de dominio tratados como unidad.",
          "Repository Pattern: Abstracción de persistencia con interfaz de colección."
        ],
        examples: [
          "Spring + Hexagonal: Puertos para casos de uso, adaptadores para persistencia y REST.",
          "Next.js + Clean Architecture: Separación de páginas, servicios y repositorios.",
          "Django + DDD: Bounded contexts como apps Django con modelos de dominio ricos.",
          "NestJS + CQRS: Commands y Queries separados con Event Bus integrado."
        ],
        resources: [
          { title: "Hexagonal Architecture - Alistair Cockburn", url: "https://alistair.cockburn.us/hexagonal-architecture/" },
          { title: "Clean Architecture - Uncle Bob", url: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html" },
          { title: "Domain-Driven Design - Eric Evans", url: "https://domainlanguage.com/ddd/" },
          { title: "Implementing DDD - Vaughn Vernon", url: "https://vaughnvernon.com/?page_id=168" }
        ],
        keyPoints: [
          "La arquitectura debe ser independiente del framework en su núcleo",
          "DDD es especialmente útil en dominios de negocio complejos",
          "Bounded contexts ayudan a escalar equipos y sistemas",
          "La arquitectura limpia facilita testing y cambios tecnológicos"
        ]
      },
      {
        id: 16,
        title: "Implementación y Evaluación Final",
        description: "Implementa y evalúa la arquitectura desarrollada con el framework seleccionado, considerando criterios de calidad y mejora continua",
        concepts: [
          "CI/CD (Continuous Integration/Continuous Deployment): Automatización de build, test y deploy.",
          "Infrastructure as Code (IaC): Gestión de infraestructura mediante código versionado.",
          "Observability: Logs, métricas y traces para entender comportamiento del sistema.",
          "Feature Flags: Toggles para activar/desactivar funcionalidades sin deploy.",
          "Blue-Green Deployment: Estrategia de deploy con dos entornos de producción.",
          "Chaos Engineering: Experimentación para descubrir debilidades del sistema."
        ],
        examples: [
          "GitHub Actions Pipeline: CI/CD completo con testing, build y deploy a Kubernetes.",
          "Terraform Infrastructure: IaC para provisionar AWS con VPC, EKS y RDS.",
          "Datadog Observability: Stack completo con APM, logs y dashboards personalizados.",
          "Netflix Chaos Monkey: Inyección de fallos para validar resiliencia."
        ],
        resources: [
          { title: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" },
          { title: "Terraform Documentation", url: "https://www.terraform.io/docs" },
          { title: "OpenTelemetry", url: "https://opentelemetry.io/" },
          { title: "Chaos Engineering Principles", url: "https://principlesofchaos.org/" }
        ],
        keyPoints: [
          "CI/CD reduce riesgos y acelera entrega de valor",
          "IaC permite reproducibilidad y auditoría de infraestructura",
          "Observability es prerequisito para operación efectiva",
          "La mejora continua requiere métricas y experimentación"
        ]
      }
    ]
  }
];
