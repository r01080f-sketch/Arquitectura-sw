export interface DetailedConcept {
  title: string;
  definition: string;
  explanation: string;
  characteristics: string[];
  advantages: string[];
  disadvantages: string[];
  realWorldApplication: string;
  codeExample?: string;
  diagram?: string;
  bestPractices: string[];
  commonMistakes: string[];
  relatedConcepts: string[];
}

export interface WeekDetailedContent {
  weekId: number;
  weekTitle: string;
  introduction: string;
  learningObjectives: string[];
  detailedConcepts: DetailedConcept[];
  practicalExercise: {
    title: string;
    description: string;
    steps: string[];
    expectedOutcome: string;
  };
  summary: string;
  reviewQuestions: string[];
}

export const detailedConceptsData: WeekDetailedContent[] = [
  // ==================== UNIDAD 1 ====================
  {
    weekId: 1,
    weekTitle: "Conceptos Fundamentales de Arquitectura de Software",
    introduction: "La arquitectura de software es el esqueleto que sostiene todo sistema digital. Así como un edificio necesita planos estructurales antes de construirse, el software requiere una arquitectura bien pensada que defina cómo se organizarán sus componentes, cómo se comunicarán entre sí y cómo responderán a los requisitos del negocio. Esta semana exploraremos los fundamentos que todo arquitecto de software debe dominar.",
    learningObjectives: [
      "Comprender qué es la arquitectura de software y por qué es fundamental",
      "Identificar los componentes principales de una arquitectura",
      "Reconocer los diferentes estilos arquitectónicos",
      "Entender la importancia de los atributos de calidad",
      "Aplicar el concepto de vistas arquitectónicas"
    ],
    detailedConcepts: [
      {
        title: "Arquitectura de Software",
        definition: "La arquitectura de software es la estructura o estructuras de un sistema, que comprende elementos de software, las propiedades externamente visibles de esos elementos, y las relaciones entre ellos. Es la organización fundamental de un sistema, encarnada en sus componentes, sus relaciones entre sí y con el entorno, y los principios que gobiernan su diseño y evolución.",
        explanation: "Imagina que estás construyendo una ciudad. No empiezas colocando ladrillos al azar; primero planificas dónde irán las calles principales, dónde los edificios residenciales, dónde los comerciales, cómo fluirá el tráfico y cómo llegarán los servicios básicos. La arquitectura de software hace exactamente lo mismo: define el 'mapa urbano' de tu aplicación antes de escribir una sola línea de código. Esta disciplina surgió en los años 90 cuando los sistemas se volvieron tan complejos que era imposible gestionarlos sin una visión estructural clara. Hoy, con microservicios, cloud computing y sistemas distribuidos, la arquitectura es más crítica que nunca.",
        characteristics: [
          "Es abstracta: se enfoca en la estructura, no en los detalles de implementación",
          "Es fundamental: las decisiones arquitectónicas son difíciles de cambiar después",
          "Es multidimensional: puede verse desde diferentes perspectivas (vistas)",
          "Es evolutiva: debe adaptarse a cambios en requisitos y tecnología",
          "Es comunicativa: sirve como lenguaje común entre stakeholders"
        ],
        advantages: [
          "Reduce riesgos al identificar problemas tempranamente",
          "Facilita la comunicación entre equipos técnicos y de negocio",
          "Permite estimar costos y tiempos con mayor precisión",
          "Mejora la calidad del sistema resultante",
          "Facilita la evolución y mantenimiento a largo plazo"
        ],
        disadvantages: [
          "Requiere tiempo y recursos al inicio del proyecto",
          "Puede ser difícil de modificar una vez implementada",
          "Necesita arquitectos experimentados para diseñarla correctamente",
          "Puede volverse obsoleta si no se actualiza con el sistema"
        ],
        realWorldApplication: "Netflix revolucionó su arquitectura en 2009 cuando migró de un monolito a microservicios. Esta decisión arquitectónica les permitió escalar de 10 millones a más de 200 millones de suscriptores. Su arquitectura actual incluye más de 700 microservicios independientes, cada uno desplegable por separado, permitiendo que equipos pequeños trabajen de forma autónoma y que el sistema maneje picos de tráfico de más de 15,000 requests por segundo.",
        codeExample: `// Ejemplo conceptual de arquitectura en capas
// Capa de Presentación (UI)
class UserInterface {
  constructor(private businessLogic: BusinessLogic) {}
  
  displayUserProfile(userId: string) {
    const user = this.businessLogic.getUserProfile(userId);
    return this.renderProfile(user);
  }
}

// Capa de Lógica de Negocio
class BusinessLogic {
  constructor(private dataAccess: DataAccess) {}
  
  getUserProfile(userId: string): User {
    const user = this.dataAccess.findUser(userId);
    return this.applyBusinessRules(user);
  }
}

// Capa de Acceso a Datos
class DataAccess {
  findUser(userId: string): User {
    return database.query('SELECT * FROM users WHERE id = ?', userId);
  }
}`,
        diagram: `
┌─────────────────────────────────────────────────────────┐
│                    ARQUITECTURA EN CAPAS                 │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────┐   │
│  │            CAPA DE PRESENTACIÓN                  │   │
│  │         (UI, Controllers, Views)                 │   │
│  └─────────────────────┬───────────────────────────┘   │
│                        │                                │
│  ┌─────────────────────▼───────────────────────────┐   │
│  │          CAPA DE LÓGICA DE NEGOCIO              │   │
│  │        (Services, Business Rules)                │   │
│  └─────────────────────┬───────────────────────────┘   │
│                        │                                │
│  ┌─────────────────────▼───────────────────────────┐   │
│  │           CAPA DE ACCESO A DATOS                │   │
│  │      (Repositories, Data Mappers)               │   │
│  └─────────────────────┬───────────────────────────┘   │
│                        │                                │
│  ┌─────────────────────▼───────────────────────────┐   │
│  │              BASE DE DATOS                       │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘`,
        bestPractices: [
          "Documentar todas las decisiones arquitectónicas con ADRs",
          "Validar la arquitectura con prototipos antes de implementar",
          "Involucrar a stakeholders en decisiones arquitectónicas clave",
          "Revisar y actualizar la arquitectura regularmente",
          "Usar herramientas de modelado para visualizar la arquitectura"
        ],
        commonMistakes: [
          "No considerar atributos de calidad desde el inicio",
          "Sobre-ingeniería: diseñar para problemas que no existen",
          "Sub-ingeniería: ignorar la arquitectura por completo",
          "No documentar las decisiones y sus razones",
          "Copiar arquitecturas sin entender el contexto"
        ],
        relatedConcepts: ["Patrones de diseño", "Estilos arquitectónicos", "Atributos de calidad", "Vistas 4+1", "ADRs"]
      },
      {
        title: "Componentes de Software",
        definition: "Un componente es una unidad modular de software que encapsula un conjunto de funcionalidades relacionadas y se comunica con otros componentes a través de interfaces bien definidas. Es una pieza reemplazable que proporciona y consume servicios.",
        explanation: "Piensa en los componentes como piezas de LEGO. Cada pieza tiene una forma específica (interfaz) que determina cómo puede conectarse con otras piezas. Puedes reemplazar una pieza roja por una azul si tienen la misma forma, sin afectar la estructura general. De manera similar, un componente de software puede ser reemplazado por otro que implemente la misma interfaz. Esta modularidad es clave para sistemas mantenibles y escalables.",
        characteristics: [
          "Encapsulamiento: oculta detalles internos de implementación",
          "Interfaces definidas: especifica claramente qué servicios ofrece",
          "Reemplazable: puede sustituirse sin afectar otros componentes",
          "Independiente: puede desarrollarse y probarse aisladamente",
          "Reutilizable: puede usarse en diferentes contextos"
        ],
        advantages: [
          "Desarrollo paralelo por diferentes equipos",
          "Testing más sencillo por aislamiento",
          "Mantenimiento simplificado",
          "Reutilización de código entre proyectos",
          "Despliegue independiente en arquitecturas modernas"
        ],
        disadvantages: [
          "Overhead de comunicación entre componentes",
          "Complejidad en gestión de dependencias",
          "Posible duplicación de código entre componentes",
          "Curva de aprendizaje para diseño de interfaces"
        ],
        realWorldApplication: "Amazon desarrolló su arquitectura de componentes famosamente después de un mandato de Jeff Bezos en 2002: todos los equipos debían exponer sus funcionalidades como servicios. Esto transformó a Amazon de una empresa de retail a una potencia tecnológica, eventualmente dando origen a AWS.",
        codeExample: `// Ejemplo de componente con interfaz definida
interface PaymentGateway {
  processPayment(amount: number, card: CardInfo): PaymentResult;
  refund(transactionId: string): RefundResult;
  getTransactionStatus(transactionId: string): TransactionStatus;
}

// Componente concreto: Stripe
class StripePaymentGateway implements PaymentGateway {
  processPayment(amount: number, card: CardInfo): PaymentResult {
    // Implementación específica de Stripe
    return stripe.charges.create({ amount, source: card.token });
  }
  
  refund(transactionId: string): RefundResult {
    return stripe.refunds.create({ charge: transactionId });
  }
  
  getTransactionStatus(transactionId: string): TransactionStatus {
    return stripe.charges.retrieve(transactionId);
  }
}

// Componente alternativo: PayPal
class PayPalPaymentGateway implements PaymentGateway {
  processPayment(amount: number, card: CardInfo): PaymentResult {
    // Implementación específica de PayPal
    return paypal.payments.create({ amount, payer: card });
  }
  // ... otros métodos
}`,
        diagram: `
┌────────────────────────────────────────────────────────────┐
│                    COMPONENTE DE PAGOS                      │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────────┐    Interface    ┌─────────────────┐ │
│  │   OrderService   │◄───────────────►│ PaymentGateway  │ │
│  └──────────────────┘                 └────────┬────────┘ │
│                                                │          │
│                     ┌──────────────────────────┼──────────┤
│                     │                          │          │
│           ┌─────────▼────────┐     ┌──────────▼────────┐ │
│           │ StripeGateway    │     │   PayPalGateway   │ │
│           │ (Implementación) │     │  (Implementación) │ │
│           └──────────────────┘     └───────────────────┘ │
│                                                            │
└────────────────────────────────────────────────────────────┘`,
        bestPractices: [
          "Diseñar interfaces antes que implementaciones",
          "Mantener componentes pequeños y enfocados (Single Responsibility)",
          "Documentar las interfaces públicas exhaustivamente",
          "Versionar las interfaces para compatibilidad hacia atrás",
          "Usar inyección de dependencias para conectar componentes"
        ],
        commonMistakes: [
          "Crear componentes demasiado grandes (God components)",
          "Exponer detalles internos en la interfaz",
          "Acoplar componentes directamente sin interfaces",
          "No versionar cambios en interfaces públicas",
          "Ignorar la gestión de dependencias circulares"
        ],
        relatedConcepts: ["Interfaces", "Contratos", "Módulos", "Microservicios", "Inyección de dependencias"]
      },
      {
        title: "Conectores Arquitectónicos",
        definition: "Los conectores son mecanismos que median la comunicación, coordinación y cooperación entre componentes. Definen cómo los componentes interactúan, qué datos intercambian y bajo qué protocolos.",
        explanation: "Si los componentes son las ciudades, los conectores son las carreteras, vías de tren y líneas de comunicación que las conectan. Pueden ser tan simples como una llamada a función o tan complejos como un sistema de mensajería distribuida. El tipo de conector elegido afecta dramáticamente el rendimiento, la escalabilidad y la resiliencia del sistema.",
        characteristics: [
          "Median la interacción entre componentes",
          "Pueden ser síncronos o asíncronos",
          "Definen protocolos de comunicación",
          "Pueden transformar datos en tránsito",
          "Pueden implementar políticas de seguridad y logging"
        ],
        advantages: [
          "Desacoplan componentes permitiendo evolución independiente",
          "Centralizan lógica de comunicación",
          "Facilitan testing y debugging",
          "Permiten cambiar mecanismos de comunicación sin afectar componentes",
          "Pueden implementar cross-cutting concerns (logging, auth, retry)"
        ],
        disadvantages: [
          "Añaden latencia a la comunicación",
          "Pueden ser puntos únicos de fallo",
          "Aumentan la complejidad del sistema",
          "Requieren monitoreo y mantenimiento adicional"
        ],
        realWorldApplication: "Apache Kafka, usado por LinkedIn, Uber y Netflix, es un conector que maneja trillones de mensajes diarios. Permite que servicios productores y consumidores trabajen de forma completamente desacoplada, con garantías de entrega y capacidad de replay de eventos.",
        codeExample: `// Tipos de conectores

// 1. Conector síncrono: HTTP REST
class HttpConnector {
  async request(url: string, data: any): Promise<Response> {
    return await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  }
}

// 2. Conector asíncrono: Message Queue
class MessageQueueConnector {
  constructor(private queue: MessageQueue) {}
  
  publish(topic: string, message: any): void {
    this.queue.send(topic, JSON.stringify(message));
  }
  
  subscribe(topic: string, handler: (msg: any) => void): void {
    this.queue.on(topic, (msg) => handler(JSON.parse(msg)));
  }
}

// 3. Conector Event-Driven
class EventBusConnector {
  private handlers: Map<string, Function[]> = new Map();
  
  emit(event: string, data: any): void {
    this.handlers.get(event)?.forEach(h => h(data));
  }
  
  on(event: string, handler: Function): void {
    const existing = this.handlers.get(event) || [];
    this.handlers.set(event, [...existing, handler]);
  }
}`,
        diagram: `
┌─────────────────────────────────────────────────────────────┐
│              TIPOS DE CONECTORES ARQUITECTÓNICOS             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  SÍNCRONO (Request-Response)                                │
│  ┌───────────┐    HTTP/REST     ┌───────────┐              │
│  │ Cliente   │ ───────────────► │ Servidor  │              │
│  │           │ ◄─────────────── │           │              │
│  └───────────┘    Response      └───────────┘              │
│                                                             │
│  ASÍNCRONO (Message Queue)                                  │
│  ┌───────────┐                  ┌───────────┐              │
│  │ Productor │ ──► [█████] ──►  │ Consumidor│              │
│  └───────────┘     Queue        └───────────┘              │
│                                                             │
│  EVENT-DRIVEN (Pub/Sub)                                     │
│  ┌───────────┐    Publish       ┌───────────┐              │
│  │ Publisher │ ──────┬────────► │Subscriber1│              │
│  └───────────┘       │          └───────────┘              │
│                      │          ┌───────────┐              │
│                      └────────► │Subscriber2│              │
│                                 └───────────┘              │
└─────────────────────────────────────────────────────────────┘`,
        bestPractices: [
          "Elegir el tipo de conector según requisitos de latencia y consistencia",
          "Implementar retry logic y circuit breakers",
          "Añadir logging y tracing para debugging",
          "Usar timeouts apropiados para evitar bloqueos",
          "Considerar la semántica de entrega (at-least-once, at-most-once, exactly-once)"
        ],
        commonMistakes: [
          "Usar conectores síncronos cuando se requiere alta disponibilidad",
          "No manejar fallos de comunicación adecuadamente",
          "Ignorar la latencia de red en diseños distribuidos",
          "No implementar idempotencia en operaciones",
          "Acoplar la lógica de negocio al mecanismo de comunicación"
        ],
        relatedConcepts: ["Message Brokers", "API Gateway", "Service Mesh", "Event Bus", "RPC"]
      },
      {
        title: "Estilos Arquitectónicos",
        definition: "Un estilo arquitectónico es un conjunto nombrado de decisiones de diseño arquitectónico que son aplicables en un contexto de desarrollo dado, restringen las decisiones específicas de una arquitectura dentro de ese contexto, y producen cualidades beneficiosas en el sistema resultante.",
        explanation: "Los estilos arquitectónicos son como géneros musicales. Jazz, rock y clásica tienen estructuras, instrumentos y reglas diferentes, pero cada uno es apropiado para diferentes situaciones. Similarmente, microservicios, monolitos y arquitecturas en capas tienen características distintas que los hacen más o menos apropiados según el contexto del proyecto.",
        characteristics: [
          "Definen patrones de organización estructural",
          "Imponen restricciones sobre cómo se organizan los componentes",
          "Tienen trade-offs bien conocidos",
          "Pueden combinarse en arquitecturas híbridas",
          "Evolucionan con las necesidades de la industria"
        ],
        advantages: [
          "Proporcionan soluciones probadas a problemas comunes",
          "Facilitan comunicación usando vocabulario compartido",
          "Reducen riesgo al usar patrones conocidos",
          "Permiten razonamiento sobre propiedades del sistema",
          "Aceleran el diseño al no empezar de cero"
        ],
        disadvantages: [
          "Pueden no ajustarse perfectamente a requisitos específicos",
          "Requieren conocimiento profundo para aplicarlos correctamente",
          "Pueden llevar a sobre-ingeniería si se eligen mal",
          "Las tendencias pueden oscurecer la elección correcta"
        ],
        realWorldApplication: "Spotify migró de un monolito a una arquitectura de 'squadified microservices'. Cada squad (equipo pequeño) posee uno o más microservicios, permitiendo autonomía total. Esto les permite lanzar features múltiples veces al día y escalar a más de 400 millones de usuarios.",
        codeExample: `// Comparación de estilos arquitectónicos

// 1. MONOLITO: Todo en una aplicación
class MonolithicApp {
  userService = new UserService();
  orderService = new OrderService();
  paymentService = new PaymentService();
  
  processOrder(userId: string, items: Item[]) {
    const user = this.userService.getUser(userId);
    const order = this.orderService.createOrder(user, items);
    return this.paymentService.process(order);
  }
}

// 2. MICROSERVICIOS: Servicios independientes
// user-service/index.ts
app.get('/users/:id', (req, res) => {
  res.json(UserRepository.find(req.params.id));
});

// order-service/index.ts  
app.post('/orders', async (req, res) => {
  const user = await fetch(\`http://user-service/users/\${req.body.userId}\`);
  const order = OrderRepository.create(user, req.body.items);
  await messageQueue.publish('order.created', order);
  res.json(order);
});

// 3. EVENT-DRIVEN: Comunicación por eventos
eventBus.on('order.created', async (order) => {
  await PaymentService.process(order);
  eventBus.emit('payment.processed', { orderId: order.id });
});`,
        diagram: `
┌─────────────────────────────────────────────────────────────┐
│                  ESTILOS ARQUITECTÓNICOS                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  MONOLITO                     MICROSERVICIOS                │
│  ┌─────────────────┐          ┌─────┐ ┌─────┐ ┌─────┐      │
│  │ ┌─────────────┐ │          │ Usr │ │ Ord │ │ Pay │      │
│  │ │   Users     │ │          │ Svc │ │ Svc │ │ Svc │      │
│  │ ├─────────────┤ │          └──┬──┘ └──┬──┘ └──┬──┘      │
│  │ │   Orders    │ │             │       │       │          │
│  │ ├─────────────┤ │          ───┴───────┴───────┴───       │
│  │ │  Payments   │ │                  Network               │
│  │ └─────────────┘ │                                        │
│  └─────────────────┘                                        │
│                                                             │
│  CAPAS                        EVENT-DRIVEN                  │
│  ┌─────────────────┐          ┌─────┐     ┌─────┐          │
│  │  Presentation   │          │ Pub │────►│Event│          │
│  ├─────────────────┤          └─────┘     │ Bus │          │
│  │    Business     │                      └──┬──┘          │
│  ├─────────────────┤          ┌─────┐        │   ┌─────┐   │
│  │      Data       │          │Sub 1│◄───────┴──►│Sub 2│   │
│  └─────────────────┘          └─────┘            └─────┘   │
└─────────────────────────────────────────────────────────────┘`,
        bestPractices: [
          "Elegir el estilo basándose en requisitos, no en tendencias",
          "Considerar el tamaño y experiencia del equipo",
          "Evaluar la complejidad operacional de cada estilo",
          "Permitir evolución gradual entre estilos",
          "Documentar las razones de la elección"
        ],
        commonMistakes: [
          "Elegir microservicios para proyectos pequeños",
          "Subestimar la complejidad operacional de sistemas distribuidos",
          "No considerar la curva de aprendizaje del equipo",
          "Ignorar los costos de infraestructura",
          "Copiar arquitecturas de empresas grandes sin contexto"
        ],
        relatedConcepts: ["Monolito", "Microservicios", "SOA", "Serverless", "Event-Driven"]
      },
      {
        title: "Atributos de Calidad",
        definition: "Los atributos de calidad son propiedades medibles de un sistema que indican qué tan bien satisface las necesidades de los stakeholders. Incluyen características como rendimiento, seguridad, disponibilidad, mantenibilidad y usabilidad.",
        explanation: "Los atributos de calidad son como las especificaciones de un automóvil: velocidad máxima, consumo de combustible, seguridad en colisiones, facilidad de mantenimiento. Diferentes compradores priorizan diferentes atributos. Un taxi necesita durabilidad, un deportivo necesita velocidad, un familiar necesita espacio. De manera similar, diferentes sistemas priorizan diferentes atributos de calidad según su contexto de uso.",
        characteristics: [
          "Son requisitos no funcionales del sistema",
          "Deben ser medibles y testeables",
          "Frecuentemente compiten entre sí (trade-offs)",
          "Afectan directamente la arquitectura",
          "Son difíciles de añadir después de la implementación"
        ],
        advantages: [
          "Guían decisiones arquitectónicas objetivamente",
          "Permiten evaluación cuantitativa del sistema",
          "Facilitan comunicación con stakeholders",
          "Definen criterios de éxito claros",
          "Ayudan a priorizar esfuerzos de desarrollo"
        ],
        disadvantages: [
          "Pueden ser difíciles de medir precisamente",
          "Requieren herramientas y procesos específicos",
          "Los trade-offs requieren negociación con stakeholders",
          "Pueden incrementar costos de desarrollo"
        ],
        realWorldApplication: "Google define SLOs (Service Level Objectives) para todos sus servicios. Por ejemplo, Google Search tiene un objetivo de latencia de menos de 200ms para el 99% de las queries. Esta métrica guía todas las decisiones arquitectónicas, desde la ubicación de data centers hasta la estructura de índices.",
        codeExample: `// Ejemplo de medición de atributos de calidad

// RENDIMIENTO: Medir tiempo de respuesta
const measurePerformance = async (operation: () => Promise<any>) => {
  const start = performance.now();
  await operation();
  const duration = performance.now() - start;
  
  metrics.record('operation.latency', duration);
  
  if (duration > SLA_THRESHOLD) {
    alerting.notify('SLA breach detected');
  }
};

// DISPONIBILIDAD: Health checks
app.get('/health', (req, res) => {
  const checks = {
    database: db.isConnected(),
    cache: redis.ping(),
    externalAPI: externalService.isHealthy()
  };
  
  const isHealthy = Object.values(checks).every(c => c);
  res.status(isHealthy ? 200 : 503).json(checks);
});

// ESCALABILIDAD: Auto-scaling basado en métricas
const autoScaler = {
  checkAndScale: () => {
    const cpuUsage = metrics.get('cpu.usage');
    const requestRate = metrics.get('requests.per_second');
    
    if (cpuUsage > 80 || requestRate > 1000) {
      kubernetes.scale('deployment', { replicas: '+2' });
    }
  }
};`,
        diagram: `
┌─────────────────────────────────────────────────────────────┐
│              ATRIBUTOS DE CALIDAD (ISO 25010)               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │ Rendimiento │ │Disponibilidad│ │ Seguridad  │           │
│  │   - Latencia│ │  - Uptime   │ │- Autenticac.│           │
│  │   - Throughp│ │  - MTTR     │ │- Autorización│          │
│  │   - Uso CPU │ │  - MTBF     │ │- Encriptación│          │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │Mantenibilidad│ │Escalabilidad│ │  Usabilidad │           │
│  │  - Modularid│ │ - Horizontal│ │- Accesibilid│           │
│  │  - Testeabil│ │ - Vertical  │ │- Learnabilit│           │
│  │  - Legibilid│ │ - Elástica  │ │- Eficiencia │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│                                                             │
│  TRADE-OFFS COMUNES:                                        │
│  • Seguridad ◄────────────────────► Usabilidad              │
│  • Rendimiento ◄──────────────────► Mantenibilidad          │
│  • Consistencia ◄─────────────────► Disponibilidad          │
│                                                             │
└─────────────────────────────────────────────────────────────┘`,
        bestPractices: [
          "Definir atributos de calidad con métricas específicas",
          "Priorizar atributos con stakeholders desde el inicio",
          "Implementar monitoreo continuo de atributos clave",
          "Documentar trade-offs y sus justificaciones",
          "Revisar y ajustar objetivos según evoluciona el sistema"
        ],
        commonMistakes: [
          "Definir atributos vagos como 'el sistema debe ser rápido'",
          "Ignorar atributos de calidad durante el desarrollo",
          "No medir atributos en producción",
          "Intentar optimizar todos los atributos simultáneamente",
          "No involucrar stakeholders en la priorización"
        ],
        relatedConcepts: ["SLA", "SLO", "SLI", "NFRs", "ISO 25010", "Performance Testing"]
      },
      {
        title: "Vistas Arquitectónicas (Modelo 4+1)",
        definition: "Las vistas arquitectónicas son representaciones de un sistema desde diferentes perspectivas. El modelo 4+1, propuesto por Philippe Kruchten, incluye cuatro vistas principales (Lógica, Desarrollo, Proceso, Física) más una vista de Escenarios que las conecta.",
        explanation: "Imagina describir un edificio: un arquitecto ve los planos estructurales, un electricista ve el cableado, un plomero ve las tuberías, y un usuario ve los espacios habitables. Todos ven el mismo edificio pero desde perspectivas diferentes. Las vistas arquitectónicas hacen lo mismo para software: cada stakeholder puede ver la representación más relevante para su rol.",
        characteristics: [
          "Cada vista representa una perspectiva específica del sistema",
          "Las vistas son complementarias, no redundantes",
          "Los escenarios (casos de uso) conectan todas las vistas",
          "Diferentes stakeholders se enfocan en diferentes vistas",
          "Siguen el estándar ISO/IEC 42010"
        ],
        advantages: [
          "Facilitan comunicación con diferentes stakeholders",
          "Permiten análisis enfocado de aspectos específicos",
          "Reducen complejidad al dividir el sistema en partes manejables",
          "Proporcionan documentación completa del sistema",
          "Permiten verificar consistencia entre perspectivas"
        ],
        disadvantages: [
          "Requieren esfuerzo para mantener sincronizadas",
          "Pueden generar inconsistencias si no se gestionan bien",
          "Necesitan herramientas apropiadas para modelado",
          "Pueden ser excesivas para sistemas simples"
        ],
        realWorldApplication: "Microsoft usa el modelo 4+1 extensivamente en la documentación de Azure. Cada servicio tiene documentación que incluye vistas lógicas (cómo funcionan los componentes), de despliegue (cómo se distribuyen en data centers), de proceso (cómo manejan requests concurrentes) y de desarrollo (cómo se organizan los equipos de desarrollo).",
        codeExample: `// Ejemplo: Diferentes vistas de un sistema de e-commerce

// VISTA LÓGICA: Clases y relaciones de negocio
class Order {
  items: OrderItem[];
  customer: Customer;
  shippingAddress: Address;
  
  calculateTotal(): Money { /* ... */ }
  applyDiscount(code: string): void { /* ... */ }
}

// VISTA DE DESARROLLO: Organización de código
// src/
//   domains/
//     orders/
//       Order.ts
//       OrderRepository.ts
//       OrderService.ts
//     customers/
//       Customer.ts
//       CustomerRepository.ts

// VISTA DE PROCESO: Concurrencia y comunicación
const orderWorkflow = {
  steps: [
    { name: 'validateOrder', async: false },
    { name: 'reserveInventory', async: true, queue: 'inventory' },
    { name: 'processPayment', async: true, queue: 'payments' },
    { name: 'notifyShipping', async: true, queue: 'shipping' }
  ]
};

// VISTA FÍSICA: Despliegue en infraestructura
const deployment = {
  production: {
    'us-east-1': { instances: 10, type: 'c5.xlarge' },
    'eu-west-1': { instances: 5, type: 'c5.large' },
    database: { type: 'Aurora', replicas: 3 },
    cache: { type: 'ElastiCache', nodes: 2 }
  }
};`,
        diagram: `
┌─────────────────────────────────────────────────────────────┐
│                   MODELO 4+1 DE VISTAS                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    ┌───────────────┐                        │
│                    │   ESCENARIOS  │                        │
│                    │  (Casos de Uso)│                        │
│                    └───────┬───────┘                        │
│                            │                                │
│         ┌──────────────────┼──────────────────┐            │
│         │                  │                  │            │
│  ┌──────▼──────┐    ┌──────▼──────┐    ┌─────▼──────┐     │
│  │   LÓGICA    │    │  DESARROLLO │    │   PROCESO  │     │
│  │             │    │             │    │            │     │
│  │ • Clases    │    │ • Módulos   │    │ • Threads  │     │
│  │ • Objetos   │    │ • Paquetes  │    │ • Procesos │     │
│  │ • Relaciones│    │ • Capas     │    │ • Comunic. │     │
│  └──────┬──────┘    └──────┬──────┘    └─────┬──────┘     │
│         │                  │                  │            │
│         └──────────────────┼──────────────────┘            │
│                            │                                │
│                    ┌───────▼───────┐                        │
│                    │    FÍSICA     │                        │
│                    │               │                        │
│                    │ • Servidores  │                        │
│                    │ • Redes       │                        │
│                    │ • Deployment  │                        │
│                    └───────────────┘                        │
└─────────────────────────────────────────────────────────────┘`,
        bestPractices: [
          "Usar diagramas UML o C4 para cada vista",
          "Mantener las vistas actualizadas con el código",
          "Identificar stakeholders para cada vista",
          "Validar consistencia entre vistas regularmente",
          "Automatizar generación de vistas donde sea posible"
        ],
        commonMistakes: [
          "Crear solo una vista (usualmente la lógica)",
          "No mantener las vistas actualizadas",
          "Mezclar conceptos de diferentes vistas",
          "No validar consistencia entre vistas",
          "Ignorar la vista de proceso en sistemas concurrentes"
        ],
        relatedConcepts: ["UML", "C4 Model", "ISO 42010", "ADRs", "Documentación técnica"]
      }
    ],
    practicalExercise: {
      title: "Diseño de Arquitectura para Sistema de Reservas",
      description: "Diseñar la arquitectura de un sistema de reservas de hotel que debe manejar 10,000 reservas diarias, con picos de hasta 1,000 usuarios concurrentes.",
      steps: [
        "Identificar los componentes principales (Usuarios, Hoteles, Habitaciones, Reservas, Pagos)",
        "Definir los conectores entre componentes (REST APIs, Message Queue para notificaciones)",
        "Elegir un estilo arquitectónico justificando la decisión",
        "Definir los atributos de calidad prioritarios (disponibilidad 99.9%, latencia < 200ms)",
        "Crear las 4+1 vistas del sistema",
        "Documentar las decisiones en formato ADR"
      ],
      expectedOutcome: "Documento de arquitectura completo con diagramas, decisiones documentadas y justificaciones basadas en atributos de calidad."
    },
    summary: "En esta semana hemos explorado los fundamentos de la arquitectura de software: qué es, por qué importa, y cómo se estructura. Comprendimos que una arquitectura bien diseñada es el fundamento de sistemas exitosos, que los componentes y conectores son los bloques de construcción básicos, que los estilos arquitectónicos proporcionan soluciones probadas, que los atributos de calidad guían nuestras decisiones, y que las vistas arquitectónicas nos permiten comunicar el diseño a diferentes stakeholders.",
    reviewQuestions: [
      "¿Cuál es la diferencia entre arquitectura de software y diseño de software?",
      "¿Por qué las decisiones arquitectónicas son difíciles de cambiar?",
      "¿Cuándo elegirías microservicios sobre un monolito?",
      "¿Cómo afectan los atributos de calidad las decisiones arquitectónicas?",
      "¿Para qué stakeholders es más relevante la vista física?"
    ]
  },
  {
    weekId: 2,
    weekTitle: "Estándares Internacionales de Arquitectura",
    introduction: "Los estándares internacionales proporcionan un lenguaje común y mejores prácticas probadas para la arquitectura de software. Esta semana exploraremos los principales estándares como ISO/IEC 42010, TOGAF, ArchiMate y Zachman Framework, entendiendo cómo aplicarlos en proyectos reales.",
    learningObjectives: [
      "Comprender el propósito y estructura de ISO/IEC 42010",
      "Aplicar TOGAF en arquitectura empresarial",
      "Modelar arquitecturas usando ArchiMate",
      "Evaluar cuándo usar cada estándar o framework"
    ],
    detailedConcepts: [
      {
        title: "ISO/IEC/IEEE 42010",
        definition: "Es el estándar internacional para la descripción de arquitecturas de sistemas y software. Define conceptos, vocabulario y prácticas para crear descripciones arquitectónicas que sean comprensibles, consistentes y útiles.",
        explanation: "ISO 42010 no te dice cómo diseñar tu arquitectura, sino cómo documentarla de manera que otros puedan entenderla. Es como las reglas para escribir un contrato legal: no definen qué acordar, pero sí cómo expresarlo claramente. El estándar introduce conceptos como 'stakeholders', 'concerns', 'viewpoints' y 'views' que proporcionan un vocabulario preciso para la comunicación arquitectónica.",
        characteristics: [
          "Define vocabulario estándar para arquitectura",
          "Especifica qué debe contener una descripción arquitectónica",
          "Es agnóstico respecto a metodologías específicas",
          "Se enfoca en documentación, no en proceso de diseño",
          "Es base para otros estándares más específicos"
        ],
        advantages: [
          "Proporciona lenguaje común entre organizaciones",
          "Asegura completitud de documentación",
          "Facilita auditorías y certificaciones",
          "Mejora comunicación entre equipos",
          "Es reconocido internacionalmente"
        ],
        disadvantages: [
          "Puede ser burocrático para proyectos pequeños",
          "Requiere capacitación para aplicarlo correctamente",
          "No proporciona guías de diseño específicas",
          "Puede generar documentación excesiva"
        ],
        realWorldApplication: "La Agencia Espacial Europea (ESA) usa ISO 42010 para documentar la arquitectura de todos sus sistemas de misión. Esto permite que múltiples contratistas en diferentes países trabajen con un entendimiento común de la arquitectura del sistema.",
        bestPractices: [
          "Identificar todos los stakeholders antes de crear vistas",
          "Documentar las razones (rationale) de cada decisión",
          "Mantener trazabilidad entre concerns y vistas",
          "Usar herramientas que soporten el estándar",
          "Revisar y actualizar la descripción regularmente"
        ],
        commonMistakes: [
          "Crear vistas sin identificar stakeholders primero",
          "Omitir la documentación de decisiones y rationale",
          "No mantener consistencia entre vistas",
          "Aplicar el estándar de forma dogmática sin adaptar"
        ],
        relatedConcepts: ["Viewpoints", "Views", "Concerns", "Stakeholders", "Architecture Description"]
      },
      {
        title: "TOGAF (The Open Group Architecture Framework)",
        definition: "TOGAF es un framework de arquitectura empresarial que proporciona un enfoque para diseñar, planificar, implementar y gobernar una arquitectura de información empresarial. Incluye el ADM (Architecture Development Method) como método central.",
        explanation: "TOGAF trata la arquitectura empresarial como si fuera urbanismo: no solo diseña edificios individuales (sistemas), sino ciudades enteras (la empresa). Define cómo los diferentes sistemas de una organización deben trabajar juntos para cumplir objetivos de negocio. El ADM es un proceso iterativo que guía desde la visión inicial hasta la implementación y gobernanza.",
        characteristics: [
          "Framework completo para arquitectura empresarial",
          "ADM como método de desarrollo iterativo",
          "Define cuatro dominios: Negocio, Datos, Aplicación, Tecnología",
          "Incluye catálogo de artefactos y entregables",
          "Proporciona governance y gestión del cambio"
        ],
        advantages: [
          "Alineación de TI con objetivos de negocio",
          "Reducción de duplicación de sistemas",
          "Mejor gestión del portafolio de aplicaciones",
          "Framework probado en miles de organizaciones",
          "Certificación profesional reconocida"
        ],
        disadvantages: [
          "Puede ser demasiado pesado para organizaciones pequeñas",
          "Requiere inversión significativa en capacitación",
          "Riesgo de burocracia excesiva",
          "Necesita adaptación al contexto específico"
        ],
        realWorldApplication: "El gobierno de los Estados Unidos adoptó TOGAF como base para la Federal Enterprise Architecture (FEA), usada por todas las agencias federales para asegurar interoperabilidad y reducir costos mediante sistemas compartidos.",
        codeExample: `// Ejemplo conceptual: Mapeo de capacidades de negocio a sistemas

const enterpriseArchitecture = {
  businessCapabilities: [
    {
      name: "Gestión de Clientes",
      systems: ["CRM", "Portal de Cliente", "App Móvil"],
      dataEntities: ["Cliente", "Contacto", "Oportunidad"]
    },
    {
      name: "Gestión de Pedidos",
      systems: ["ERP", "WMS", "E-commerce"],
      dataEntities: ["Pedido", "Producto", "Inventario"]
    }
  ],
  
  integrations: [
    { from: "E-commerce", to: "ERP", protocol: "REST API" },
    { from: "ERP", to: "WMS", protocol: "Message Queue" }
  ],
  
  roadmap: [
    { year: 2024, initiative: "Migración CRM a Cloud" },
    { year: 2025, initiative: "Unificación de datos de cliente" }
  ]
};`,
        bestPractices: [
          "Adaptar TOGAF al tamaño y cultura de la organización",
          "Comenzar con un alcance limitado y expandir gradualmente",
          "Involucrar stakeholders de negocio desde el inicio",
          "Establecer governance antes de comenzar proyectos",
          "Medir el valor entregado regularmente"
        ],
        commonMistakes: [
          "Aplicar TOGAF sin adaptación",
          "Enfocarse solo en tecnología, ignorando negocio",
          "No establecer governance adecuado",
          "Crear arquitectura sin alineación con estrategia",
          "Ignorar la gestión del cambio organizacional"
        ],
        relatedConcepts: ["ADM", "Arquitectura Empresarial", "EA Governance", "Capability Mapping"]
      },
      {
        title: "ArchiMate",
        definition: "ArchiMate es un lenguaje de modelado de arquitectura empresarial abierto e independiente, soportado por The Open Group. Proporciona una representación visual uniforme para describir, analizar y comunicar arquitecturas.",
        explanation: "Si TOGAF te dice QUÉ documentar, ArchiMate te dice CÓMO dibujarlo. Es como la diferencia entre saber que necesitas un mapa y conocer los símbolos cartográficos para crearlo. ArchiMate define símbolos para elementos de negocio, aplicación, tecnología y sus relaciones, creando diagramas que cualquier arquitecto puede leer.",
        characteristics: [
          "Lenguaje visual estandarizado",
          "Tres capas: Negocio, Aplicación, Tecnología",
          "Elementos y relaciones bien definidos",
          "Compatible con TOGAF",
          "Soportado por múltiples herramientas"
        ],
        advantages: [
          "Comunicación visual clara entre stakeholders",
          "Estándar abierto sin vendor lock-in",
          "Integración con otros frameworks",
          "Análisis de impacto visual",
          "Documentación consistente"
        ],
        disadvantages: [
          "Curva de aprendizaje para dominar la notación",
          "Puede generar diagramas muy complejos",
          "Requiere herramientas especializadas para máximo beneficio",
          "No todos los stakeholders entienden la notación"
        ],
        realWorldApplication: "ABN AMRO Bank usa ArchiMate para modelar su arquitectura empresarial completa, con más de 10,000 elementos modelados. Esto les permite análisis de impacto cuando cambian regulaciones bancarias, identificando rápidamente qué sistemas y procesos son afectados.",
        diagram: `
┌─────────────────────────────────────────────────────────────┐
│                    CAPAS DE ARCHIMATE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  CAPA DE NEGOCIO                                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Actor     │──│   Proceso   │──│  Servicio   │         │
│  │  (Persona)  │  │ de Negocio  │  │ de Negocio  │         │
│  └─────────────┘  └──────┬──────┘  └──────┬──────┘         │
│                          │                │                 │
│  CAPA DE APLICACIÓN      │                │                 │
│  ┌─────────────┐  ┌──────▼──────┐  ┌──────▼──────┐         │
│  │ Componente  │──│  Servicio   │──│  Interfaz   │         │
│  │ Aplicación  │  │ Aplicación  │  │ Aplicación  │         │
│  └──────┬──────┘  └─────────────┘  └─────────────┘         │
│         │                                                   │
│  CAPA DE TECNOLOGÍA                                         │
│  ┌──────▼──────┐  ┌─────────────┐  ┌─────────────┐         │
│  │    Nodo     │──│  Artifact   │──│   Network   │         │
│  │ (Servidor)  │  │  (Deploy)   │  │   (Red)     │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
└─────────────────────────────────────────────────────────────┘`,
        bestPractices: [
          "Usar colores consistentes para cada capa",
          "Mantener diagramas simples y enfocados",
          "Crear vistas específicas para diferentes audiencias",
          "Usar herramientas con soporte nativo de ArchiMate",
          "Establecer convenciones de nombrado claras"
        ],
        commonMistakes: [
          "Mezclar demasiados niveles de detalle en un diagrama",
          "No usar las relaciones correctas entre elementos",
          "Crear diagramas sin audiencia específica en mente",
          "No mantener modelos actualizados",
          "Usar notación incorrecta para elementos"
        ],
        relatedConcepts: ["Enterprise Architecture", "TOGAF", "Modelado", "UML", "BPMN"]
      },
      {
        title: "Zachman Framework",
        definition: "El Zachman Framework es una ontología de arquitectura empresarial que organiza artefactos arquitectónicos en una matriz de 6x6. Las filas representan perspectivas de stakeholders (Planner, Owner, Designer, Builder, Implementer, User) y las columnas representan interrogantes (What, How, Where, Who, When, Why).",
        explanation: "Zachman no es una metodología, es una forma de clasificar TODO lo que necesitas saber sobre una empresa. Imagina una biblioteca donde cada libro tiene una ubicación precisa basada en qué tipo de información contiene y para quién es relevante. Zachman organiza todos los artefactos empresariales de manera similar, asegurando que nada importante se olvide.",
        characteristics: [
          "Matriz 6x6 de clasificación de artefactos",
          "Perspectivas de diferentes stakeholders",
          "Cobertura completa de aspectos empresariales",
          "Agnóstico respecto a metodologías",
          "Framework de clasificación, no de proceso"
        ],
        advantages: [
          "Visión holística de la empresa",
          "Asegura completitud de documentación",
          "Clarifica responsabilidades de stakeholders",
          "Framework estable (no cambia con tecnología)",
          "Aplicable a cualquier tipo de organización"
        ],
        disadvantages: [
          "No proporciona proceso de desarrollo",
          "36 celdas pueden ser abrumadoras",
          "Puede generar documentación excesiva",
          "Requiere mucho esfuerzo para completar"
        ],
        realWorldApplication: "El Departamento de Defensa de EE.UU. usó Zachman como base para su DoDAF (DoD Architecture Framework), adaptándolo para las necesidades específicas de sistemas militares donde la completitud de documentación es crítica para interoperabilidad entre ramas.",
        diagram: `
┌─────────────────────────────────────────────────────────────────┐
│                    ZACHMAN FRAMEWORK                             │
├─────────────────────────────────────────────────────────────────┤
│         │  WHAT   │   HOW   │  WHERE  │   WHO   │  WHEN  │ WHY  │
│         │ (Datos) │(Función)│ (Red)   │(Gente)  │(Tiempo)│(Motiv)│
├─────────┼─────────┼─────────┼─────────┼─────────┼────────┼──────┤
│PLANNER  │Lista de │Lista de │Lista de │Org      │Eventos │Metas │
│(Contexto)│ cosas  │procesos │lugares  │         │        │      │
├─────────┼─────────┼─────────┼─────────┼─────────┼────────┼──────┤
│OWNER    │Modelo   │Modelo de│Logística│Flujo de │Master  │Plan  │
│(Negocio)│Semántico│Procesos │         │Trabajo  │Schedule│Negoc.│
├─────────┼─────────┼─────────┼─────────┼─────────┼────────┼──────┤
│DESIGNER │Modelo   │Arquitec-│Arquitec-│Arquitec-│Arquitec│Reglas│
│(Sistema)│Lógico   │tura App │tura Distr│tura UI │Procesos│Negoc.│
├─────────┼─────────┼─────────┼─────────┼─────────┼────────┼──────┤
│BUILDER  │Modelo   │Diseño   │Diseño   │Diseño   │Diseño  │Diseño│
│(Tecnol.)│Físico   │Sistema  │Tecnolog │Presenta.│Control │Reglas│
├─────────┼─────────┼─────────┼─────────┼─────────┼────────┼──────┤
│IMPLEMENT│Definic. │Programa │Config.  │Config.  │Definic.│Especs│
│(Detalle)│Datos    │         │Red      │Seguridad│Timing  │Reglas│
├─────────┼─────────┼─────────┼─────────┼─────────┼────────┼──────┤
│USER     │Datos    │Sistema  │Red      │Organiz. │Schedule│Estrat│
│(Empresa)│Reales   │Funcional│Operativa│Funcional│Operac. │Trabaj│
└─────────┴─────────┴─────────┴─────────┴─────────┴────────┴──────┘`,
        bestPractices: [
          "No intentar llenar todas las celdas inmediatamente",
          "Priorizar celdas según necesidades del proyecto",
          "Usar Zachman para validar completitud, no como metodología",
          "Combinar con metodologías como TOGAF para proceso",
          "Adaptar nivel de detalle al tamaño de la organización"
        ],
        commonMistakes: [
          "Tratar Zachman como metodología de desarrollo",
          "Intentar documentar todo con el mismo nivel de detalle",
          "No priorizar qué celdas son más importantes",
          "Confundir filas (perspectivas) con fases de proyecto",
          "Ignorar que las celdas son ortogonales (independientes)"
        ],
        relatedConcepts: ["Enterprise Architecture", "TOGAF", "DoDAF", "FEAF"]
      }
    ],
    practicalExercise: {
      title: "Documentación Arquitectónica según ISO 42010",
      description: "Crear una descripción arquitectónica completa para un sistema de gestión académica universitaria, siguiendo ISO 42010.",
      steps: [
        "Identificar stakeholders: estudiantes, profesores, administración, TI",
        "Documentar concerns de cada stakeholder",
        "Definir viewpoints apropiados para cada concern",
        "Crear views correspondientes usando notación apropiada",
        "Documentar decisiones arquitectónicas con rationale",
        "Validar consistencia entre views"
      ],
      expectedOutcome: "Documento de arquitectura conforme a ISO 42010 con todas las vistas necesarias para los stakeholders identificados."
    },
    summary: "Los estándares internacionales proporcionan un lenguaje común y mejores prácticas para la arquitectura de software. ISO 42010 define cómo documentar arquitecturas, TOGAF proporciona un framework completo para arquitectura empresarial, ArchiMate ofrece un lenguaje visual estándar, y Zachman clasifica todos los artefactos empresariales en una matriz comprehensiva.",
    reviewQuestions: [
      "¿Cuál es la diferencia entre un viewpoint y una view en ISO 42010?",
      "¿Qué es el ADM en TOGAF y cuáles son sus fases principales?",
      "¿Cuáles son las tres capas de ArchiMate?",
      "¿Por qué Zachman se considera una ontología y no una metodología?",
      "¿Cuándo elegirías usar TOGAF vs aplicar solo ISO 42010?"
    ]
  },
  {
    weekId: 3,
    weekTitle: "Diseño de Propuestas Arquitectónicas",
    introduction: "Diseñar una arquitectura es tanto ciencia como arte. Esta semana aprenderemos métodos sistemáticos para crear propuestas arquitectónicas, desde el análisis de requisitos hasta la documentación de decisiones, aplicando principios probados y técnicas de validación temprana.",
    learningObjectives: [
      "Aplicar el método ADD para diseño arquitectónico",
      "Documentar decisiones usando ADRs",
      "Implementar principios de diseño fundamentales",
      "Validar decisiones mediante architectural spikes"
    ],
    detailedConcepts: [
      {
        title: "ADD (Attribute-Driven Design)",
        definition: "ADD es un método de diseño arquitectónico desarrollado por el SEI que usa los atributos de calidad como drivers principales del diseño. Es un proceso recursivo que descompone el sistema iterativamente, tomando decisiones de diseño basadas en los requisitos más importantes.",
        explanation: "ADD funciona como un escultor que comienza con un bloque de mármol y va revelando la figura mediante decisiones sucesivas de qué quitar. Empiezas con el sistema completo, identificas los atributos de calidad más críticos, eliges tácticas y patrones que los satisfagan, y luego repites el proceso con cada componente resultante hasta alcanzar el nivel de detalle necesario.",
        characteristics: [
          "Proceso recursivo de descomposición",
          "Guiado por atributos de calidad priorizados",
          "Usa tácticas arquitectónicas documentadas",
          "Produce arquitectura trazable a requisitos",
          "Permite validación temprana de decisiones"
        ],
        advantages: [
          "Diseño sistemático y repetible",
          "Trazabilidad clara de requisitos a diseño",
          "Basado en investigación del SEI",
          "Reduce decisiones arbitrarias",
          "Facilita revisiones y evaluaciones"
        ],
        disadvantages: [
          "Requiere requisitos bien definidos al inicio",
          "Puede ser burocrático para proyectos pequeños",
          "Necesita conocimiento de tácticas arquitectónicas",
          "Curva de aprendizaje significativa"
        ],
        realWorldApplication: "Boeing usa ADD para diseñar sistemas de software de aviónica donde los atributos de calidad como seguridad, disponibilidad y tiempo de respuesta son literalmente cuestión de vida o muerte. Cada decisión arquitectónica es trazable a requisitos de certificación FAA.",
        codeExample: `// Ejemplo de aplicación de ADD

interface QualityAttributeScenario {
  source: string;
  stimulus: string;
  artifact: string;
  environment: string;
  response: string;
  responseMeasure: string;
}

// Paso 1: Definir escenarios de atributos de calidad
const performanceScenario: QualityAttributeScenario = {
  source: "Usuario",
  stimulus: "Solicita búsqueda de productos",
  artifact: "Sistema de búsqueda",
  environment: "Operación normal, 10,000 usuarios concurrentes",
  response: "Retorna resultados de búsqueda",
  responseMeasure: "En menos de 200ms para el 99% de requests"
};

// Paso 2: Seleccionar tácticas para satisfacer el escenario
const selectedTactics = {
  performance: [
    "Introduce caching (Redis) para resultados frecuentes",
    "Use CDN para assets estáticos",
    "Implement database indexing",
    "Deploy read replicas for queries"
  ]
};

// Paso 3: Aplicar patrones que implementen las tácticas
const architecturalDecision = {
  pattern: "CQRS (Command Query Responsibility Segregation)",
  rationale: "Separar lecturas de escrituras permite optimizar cada camino independientemente",
  consequences: {
    positive: ["Mejor rendimiento en lecturas", "Escalabilidad independiente"],
    negative: ["Consistencia eventual", "Complejidad adicional"]
  }
};`,
        bestPractices: [
          "Priorizar atributos de calidad con stakeholders",
          "Documentar cada iteración del proceso",
          "Validar tácticas seleccionadas con prototipos",
          "Mantener catálogo de tácticas arquitectónicas",
          "Revisar diseño con pares antes de continuar"
        ],
        commonMistakes: [
          "Comenzar sin requisitos de calidad claros",
          "No priorizar atributos (todo es importante)",
          "Ignorar trade-offs entre tácticas",
          "No validar decisiones empíricamente",
          "Aplicar demasiadas tácticas simultáneamente"
        ],
        relatedConcepts: ["Tácticas arquitectónicas", "Escenarios de calidad", "ATAM", "Patrones de diseño"]
      },
      {
        title: "ADR (Architecture Decision Records)",
        definition: "Los ADRs son documentos cortos que capturan decisiones arquitectónicas importantes junto con su contexto y consecuencias. Proporciona un registro histórico de por qué se tomaron ciertas decisiones, facilitando el mantenimiento y evolución del sistema.",
        explanation: "Los ADRs son como un diario de a bordo para tu arquitectura. Cuando alguien nuevo se pregunta '¿por qué usamos MongoDB en lugar de PostgreSQL?', puede leer el ADR correspondiente y entender el contexto, las alternativas consideradas y las razones de la elección. Sin ADRs, este conocimiento se pierde cuando los arquitectos originales dejan el proyecto.",
        characteristics: [
          "Documentos cortos y enfocados",
          "Inmutables una vez aprobados",
          "Incluyen contexto, decisión y consecuencias",
          "Numerados secuencialmente",
          "Almacenados junto al código (docs as code)"
        ],
        advantages: [
          "Preservan conocimiento institucional",
          "Facilitan onboarding de nuevos miembros",
          "Permiten revisar decisiones en contexto",
          "Reducen discusiones repetidas",
          "Mejoran comunicación en equipos distribuidos"
        ],
        disadvantages: [
          "Requieren disciplina para mantener",
          "Pueden quedar desactualizados",
          "Agregan overhead al proceso",
          "Difícil determinar qué decisiones documentar"
        ],
        realWorldApplication: "GitHub almacena todos sus ADRs en un repositorio público (github/github-decision-records), permitiendo transparencia sobre cómo evolucionan sus sistemas. Esto ha sido adoptado por muchas empresas como práctica de documentación.",
        codeExample: `// Ejemplo de ADR en formato Markdown

/*
# ADR 0001: Usar PostgreSQL como base de datos principal

## Estado
Aceptado

## Contexto
Necesitamos seleccionar una base de datos para nuestro sistema de e-commerce.
Requisitos clave:
- Transacciones ACID para operaciones financieras
- Soporte para JSON para flexibilidad de esquema
- Alta disponibilidad con replicación
- Equipo tiene experiencia con SQL

Alternativas consideradas:
1. PostgreSQL
2. MySQL
3. MongoDB
4. CockroachDB

## Decisión
Usaremos PostgreSQL como base de datos principal.

## Razones
- Soporte nativo de JSON con indexación (JSONB)
- Transacciones ACID robustas
- Excelente ecosistema y herramientas
- Experiencia del equipo reduce riesgos
- Opciones de replicación maduras

## Consecuencias

### Positivas
- Flexibilidad de esquema con columnas JSONB
- Transacciones confiables para pagos
- Amplia documentación y comunidad

### Negativas
- Escalabilidad horizontal requiere más esfuerzo
- Podríamos necesitar solución separada para analytics
- Configuración de alta disponibilidad es compleja

## Referencias
- [PostgreSQL vs MySQL benchmark](url)
- [JSONB performance guide](url)
*/`,
        bestPractices: [
          "Documentar decisiones cuando aún están frescas",
          "Incluir alternativas consideradas y por qué se descartaron",
          "Usar formato consistente (template)",
          "Almacenar ADRs en control de versiones",
          "Referenciar ADRs previos cuando se deprecan"
        ],
        commonMistakes: [
          "Documentar decisiones triviales",
          "No incluir contexto suficiente",
          "Editar ADRs antiguos en lugar de crear nuevos",
          "No incluir consecuencias negativas",
          "Almacenar ADRs separados del código"
        ],
        relatedConcepts: ["Documentación técnica", "Knowledge management", "Docs as code"]
      },
      {
        title: "Principios de Diseño Arquitectónico",
        definition: "Los principios de diseño arquitectónico son guías fundamentales que orientan las decisiones de diseño hacia sistemas de alta calidad. Incluyen separación de concerns, modularidad, ocultamiento de información, alta cohesión y bajo acoplamiento.",
        explanation: "Los principios de diseño son como las leyes físicas de la arquitectura: no las inventamos, las descubrimos. Décadas de experiencia han demostrado que sistemas que siguen estos principios son más fáciles de mantener, escalar y evolucionar. Violarlos puede funcionar a corto plazo, pero genera deuda técnica que eventualmente cobra intereses.",
        characteristics: [
          "Son independientes de tecnología específica",
          "Aplican a diferentes niveles de abstracción",
          "Tienen trade-offs asociados",
          "Se complementan entre sí",
          "Evolucionan con las mejores prácticas de la industria"
        ],
        advantages: [
          "Guían decisiones de diseño consistentes",
          "Producen sistemas más mantenibles",
          "Facilitan trabajo en equipo",
          "Reducen complejidad accidental",
          "Mejoran testabilidad"
        ],
        disadvantages: [
          "Pueden entrar en conflicto entre sí",
          "Aplicación excesiva puede sobre-ingeniar",
          "Requieren juicio para balancear",
          "No son reglas absolutas"
        ],
        realWorldApplication: "Amazon aplica rigurosamente el principio de 'Two-Pizza Teams': cada servicio debe ser propiedad de un equipo que pueda alimentarse con dos pizzas (~6-10 personas). Esto fuerza modularidad y bajo acoplamiento a nivel organizacional.",
        codeExample: `// Ejemplo de aplicación de principios de diseño

// ❌ VIOLACIÓN: Alta complejidad, bajo desacoplamiento
class OrderProcessor {
  processOrder(order: Order) {
    // Validación
    if (!order.items.length) throw new Error('Empty order');
    if (!order.customer.email) throw new Error('No email');
    
    // Cálculo de precios
    let total = 0;
    for (const item of order.items) {
      total += item.price * item.quantity;
      if (item.discount) total -= item.discount;
    }
    
    // Procesamiento de pago
    const paymentResult = stripe.charges.create({
      amount: total,
      source: order.customer.cardToken
    });
    
    // Envío de notificación
    sendgrid.send({
      to: order.customer.email,
      subject: 'Order Confirmed',
      body: \`Your order #\${order.id} has been processed\`
    });
    
    // Actualización de inventario
    for (const item of order.items) {
      db.query('UPDATE inventory SET stock = stock - ? WHERE product_id = ?', 
        [item.quantity, item.productId]);
    }
  }
}

// ✅ APLICANDO PRINCIPIOS: Separación de concerns, SRP, DI

interface OrderValidator {
  validate(order: Order): ValidationResult;
}

interface PricingService {
  calculateTotal(items: OrderItem[]): Money;
}

interface PaymentGateway {
  processPayment(amount: Money, paymentMethod: PaymentMethod): PaymentResult;
}

interface NotificationService {
  sendOrderConfirmation(order: Order): void;
}

interface InventoryService {
  reserveItems(items: OrderItem[]): void;
}

class OrderProcessor {
  constructor(
    private validator: OrderValidator,
    private pricing: PricingService,
    private payment: PaymentGateway,
    private notifications: NotificationService,
    private inventory: InventoryService
  ) {}

  async processOrder(order: Order): Promise<ProcessingResult> {
    // Cada responsabilidad delegada a un servicio especializado
    const validation = this.validator.validate(order);
    if (!validation.isValid) return ProcessingResult.failed(validation.errors);
    
    const total = this.pricing.calculateTotal(order.items);
    const paymentResult = await this.payment.processPayment(total, order.paymentMethod);
    
    if (paymentResult.success) {
      await this.inventory.reserveItems(order.items);
      await this.notifications.sendOrderConfirmation(order);
    }
    
    return ProcessingResult.success(order.id);
  }
}`,
        bestPractices: [
          "Aplicar principios conscientemente, no dogmáticamente",
          "Documentar cuándo y por qué se violan principios",
          "Revisar código buscando violaciones de principios",
          "Refactorizar incrementalmente hacia mejor diseño",
          "Entrenar al equipo en principios de diseño"
        ],
        commonMistakes: [
          "Aplicar principios ciegamente sin considerar contexto",
          "Crear abstracciones prematuras",
          "No reconocer trade-offs entre principios",
          "Ignorar principios por presión de tiempo",
          "Sobre-ingeniar soluciones simples"
        ],
        relatedConcepts: ["SOLID", "DRY", "KISS", "YAGNI", "Clean Code"]
      },
      {
        title: "Architectural Spikes",
        definition: "Un architectural spike es un experimento técnico time-boxed diseñado para responder una pregunta específica sobre viabilidad técnica o reducir riesgo en una decisión arquitectónica. Es un prototipo desechable enfocado en aprendizaje.",
        explanation: "Los spikes son como experimentos científicos: formulas una hipótesis ('podemos manejar 10,000 requests/segundo con Redis'), diseñas un experimento (prototipo mínimo), lo ejecutas (benchmarks), y documentas los resultados. El código del spike usualmente se descarta, pero el conocimiento adquirido informa decisiones reales.",
        characteristics: [
          "Time-boxed (duración limitada)",
          "Enfocado en una pregunta específica",
          "Código desechable (no para producción)",
          "Resultados documentados",
          "Reduce incertidumbre técnica"
        ],
        advantages: [
          "Valida decisiones antes de comprometerse",
          "Reduce riesgo de proyectos",
          "Genera conocimiento del equipo",
          "Identifica problemas tempranamente",
          "Mejora estimaciones"
        ],
        disadvantages: [
          "Consume tiempo que podría usarse en desarrollo",
          "Puede no representar condiciones reales",
          "Riesgo de que spike se convierta en código de producción",
          "Difícil estimar duración apropiada"
        ],
        realWorldApplication: "Cuando Twitter migró de Ruby on Rails a Scala, realizaron múltiples spikes para validar que Scala podía manejar su volumen de tweets. Estos spikes revelaron desafíos inesperados con garbage collection que informaron su diseño final.",
        codeExample: `// Ejemplo de Spike: Evaluar Redis vs Memcached para cache de sesiones

/*
SPIKE: Cache de Sesiones de Usuario

PREGUNTA: ¿Redis o Memcached para cache de 1M sesiones concurrentes?

HIPÓTESIS: Redis tendrá mejor rendimiento debido a estructuras 
de datos nativas y persistence opcional.

MÉTRICAS A MEDIR:
- Latencia p50, p95, p99
- Throughput máximo
- Uso de memoria
- Comportamiento bajo presión
*/

// spike-redis.ts
import Redis from 'ioredis';
import { performance } from 'perf_hooks';

const redis = new Redis({ host: 'localhost' });

async function benchmarkRedis() {
  const results = {
    writes: [] as number[],
    reads: [] as number[],
  };

  // Simular 10,000 operaciones
  for (let i = 0; i < 10000; i++) {
    const sessionData = {
      userId: \`user_\${i}\`,
      token: crypto.randomUUID(),
      expires: Date.now() + 3600000,
      data: { preferences: {}, cart: [] }
    };

    // Medir escritura
    const writeStart = performance.now();
    await redis.set(\`session:\${i}\`, JSON.stringify(sessionData), 'EX', 3600);
    results.writes.push(performance.now() - writeStart);

    // Medir lectura
    const readStart = performance.now();
    await redis.get(\`session:\${i}\`);
    results.reads.push(performance.now() - readStart);
  }

  return {
    write: {
      p50: percentile(results.writes, 50),
      p95: percentile(results.writes, 95),
      p99: percentile(results.writes, 99),
    },
    read: {
      p50: percentile(results.reads, 50),
      p95: percentile(results.reads, 95),
      p99: percentile(results.reads, 99),
    }
  };
}

/*
RESULTADOS DEL SPIKE:

Redis:
- Write p99: 1.2ms
- Read p99: 0.8ms
- Memory: 2.1GB para 1M sesiones

Memcached:
- Write p99: 1.5ms
- Read p99: 1.1ms
- Memory: 1.8GB para 1M sesiones

DECISIÓN: Usar Redis
- Mejor rendimiento en lecturas (más frecuentes)
- Estructuras de datos nativas para features futuras
- Persistence opcional para recuperación
- Trade-off aceptable en memoria (+15%)
*/`,
        bestPractices: [
          "Definir pregunta específica antes de comenzar",
          "Establecer time-box estricto (1-3 días típicamente)",
          "Documentar resultados independientemente del outcome",
          "Simular condiciones lo más realistas posibles",
          "Compartir aprendizajes con el equipo"
        ],
        commonMistakes: [
          "Extender spike indefinidamente",
          "Usar código de spike en producción",
          "No documentar resultados y decisión",
          "Spike demasiado amplio (múltiples preguntas)",
          "No involucrar stakeholders en definición"
        ],
        relatedConcepts: ["Prototyping", "Proof of Concept", "Technical Research", "Risk Mitigation"]
      }
    ],
    practicalExercise: {
      title: "Diseño de Arquitectura para Plataforma de Streaming",
      description: "Diseñar la arquitectura de una plataforma de streaming de video usando ADD, documentando decisiones con ADRs.",
      steps: [
        "Definir escenarios de calidad: latencia < 100ms para inicio de video, 99.99% disponibilidad",
        "Aplicar ADD para seleccionar tácticas: CDN, adaptive bitrate, microservicios",
        "Crear ADRs para decisiones clave: elección de CDN, protocolo de streaming, base de datos",
        "Diseñar spike para validar rendimiento de transcoding",
        "Documentar arquitectura resultante con diagramas C4"
      ],
      expectedOutcome: "Propuesta arquitectónica completa con ADRs, diagramas y resultados de spike."
    },
    summary: "El diseño de propuestas arquitectónicas requiere un enfoque sistemático. ADD proporciona un método guiado por atributos de calidad, los ADRs preservan el conocimiento de decisiones, los principios de diseño guían hacia sistemas mantenibles, y los spikes validan decisiones de alto riesgo antes del compromiso total.",
    reviewQuestions: [
      "¿Cuáles son los pasos principales del método ADD?",
      "¿Qué secciones debe incluir un ADR bien estructurado?",
      "¿Cuándo es apropiado realizar un architectural spike?",
      "¿Cómo se relacionan los principios SOLID con la arquitectura de software?",
      "¿Por qué es importante documentar las alternativas descartadas en un ADR?"
    ]
  },
  {
    weekId: 4,
    weekTitle: "Evaluación de Arquitecturas",
    introduction: "Una arquitectura sin evaluar es como un puente sin inspección: puede parecer sólido pero ocultar problemas críticos. Esta semana aprenderemos métodos formales para evaluar arquitecturas, identificar riesgos y validar que cumplan con los requisitos de calidad.",
    learningObjectives: [
      "Aplicar el método ATAM para evaluación arquitectónica",
      "Identificar trade-offs y riesgos arquitectónicos",
      "Evaluar escalabilidad, seguridad y mantenibilidad",
      "Proponer mejoras basadas en evaluación"
    ],
    detailedConcepts: [
      {
        title: "ATAM (Architecture Tradeoff Analysis Method)",
        definition: "ATAM es un método estructurado para evaluar arquitecturas de software identificando riesgos, no-riesgos, puntos de sensibilidad y trade-offs con respecto a los atributos de calidad del sistema.",
        explanation: "ATAM es como un chequeo médico completo para tu arquitectura. Un equipo de evaluación externo examina la arquitectura desde múltiples ángulos, identificando áreas de riesgo, puntos donde pequeños cambios tienen grandes impactos, y trade-offs donde mejorar un atributo afecta otro. El resultado es un mapa de la 'salud' arquitectónica.",
        characteristics: [
          "Evaluación basada en escenarios",
          "Involucra múltiples stakeholders",
          "Identifica riesgos y trade-offs",
          "Proceso de 1-4 días típicamente",
          "Produce documentación detallada de hallazgos"
        ],
        advantages: [
          "Identifica problemas antes de implementación",
          "Facilita comunicación entre stakeholders",
          "Proporciona base objetiva para decisiones",
          "Mejora comprensión de la arquitectura",
          "Reduce riesgo de proyectos"
        ],
        disadvantages: [
          "Requiere tiempo y recursos significativos",
          "Necesita evaluadores experimentados",
          "Puede ser disruptivo para el equipo",
          "No garantiza que todos los riesgos se encuentren"
        ],
        realWorldApplication: "El SEI ha conducido más de 300 evaluaciones ATAM para organizaciones como NASA, Boeing, y Lockheed Martin. En un caso, identificaron que la arquitectura de un sistema de control de tráfico aéreo no podía cumplir requisitos de disponibilidad, ahorrando millones en reescritura tardía.",
        codeExample: `// Ejemplo de documentación de escenarios ATAM

interface ATAMScenario {
  id: string;
  qualityAttribute: string;
  source: string;
  stimulus: string;
  environment: string;
  artifact: string;
  response: string;
  responseMeasure: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

interface TradeoffPoint {
  id: string;
  scenariosAffected: string[];
  description: string;
  impact: string;
}

interface Risk {
  id: string;
  description: string;
  relatedDecision: string;
  potentialImpact: string;
  mitigation: string;
}

// Escenarios de ejemplo para sistema de e-commerce
const scenarios: ATAMScenario[] = [
  {
    id: "PERF-001",
    qualityAttribute: "Performance",
    source: "Usuario",
    stimulus: "Búsqueda de productos",
    environment: "Black Friday, 100k usuarios concurrentes",
    artifact: "Sistema de búsqueda",
    response: "Retorna resultados",
    responseMeasure: "< 200ms para p99",
    priority: "HIGH"
  },
  {
    id: "AVAIL-001",
    qualityAttribute: "Availability",
    source: "Monitoreo",
    stimulus: "Falla de nodo de base de datos",
    environment: "Producción normal",
    artifact: "Cluster de BD",
    response: "Failover automático",
    responseMeasure: "< 30 segundos de downtime",
    priority: "HIGH"
  }
];

// Trade-offs identificados
const tradeoffs: TradeoffPoint[] = [
  {
    id: "TP-001",
    scenariosAffected: ["PERF-001", "CONSIST-001"],
    description: "Cache agresivo mejora performance pero puede servir datos stale",
    impact: "Usuarios pueden ver inventario desactualizado por hasta 5 minutos"
  }
];

// Riesgos identificados
const risks: Risk[] = [
  {
    id: "RISK-001",
    description: "Single point of failure en API Gateway",
    relatedDecision: "Decisión de usar único API Gateway sin redundancia",
    potentialImpact: "Caída total del sistema si gateway falla",
    mitigation: "Implementar API Gateway en cluster activo-activo"
  }
];`,
        bestPractices: [
          "Preparar documentación arquitectónica antes de evaluación",
          "Involucrar stakeholders diversos",
          "Priorizar escenarios antes de evaluar",
          "Documentar tanto riesgos como no-riesgos",
          "Planificar seguimiento de hallazgos"
        ],
        commonMistakes: [
          "Evaluar sin documentación arquitectónica adecuada",
          "Omitir stakeholders clave",
          "No priorizar escenarios",
          "Tratar todos los riesgos como iguales",
          "No dar seguimiento a hallazgos"
        ],
        relatedConcepts: ["Escenarios de calidad", "Trade-off analysis", "Risk assessment", "SAAM"]
      },
      {
        title: "Evaluación de Escalabilidad",
        definition: "La evaluación de escalabilidad analiza la capacidad de un sistema para manejar crecimiento en carga, datos o usuarios manteniendo niveles aceptables de rendimiento.",
        explanation: "Evaluar escalabilidad es como probar los límites de un puente: ¿cuántos camiones puede soportar? ¿qué pasa si se duplica el tráfico? ¿y si se triplica? La evaluación identifica cuellos de botella actuales, límites de capacidad y estrategias para escalar cuando sea necesario.",
        characteristics: [
          "Mide límites de capacidad actual",
          "Identifica cuellos de botella",
          "Evalúa estrategias de escalado",
          "Considera escalabilidad horizontal y vertical",
          "Incluye pruebas de estrés y carga"
        ],
        advantages: [
          "Previene sorpresas en producción",
          "Informa decisiones de infraestructura",
          "Identifica optimizaciones necesarias",
          "Valida arquitectura para crecimiento",
          "Proporciona datos para capacity planning"
        ],
        disadvantages: [
          "Requiere infraestructura de testing",
          "Puede ser costoso simular escala real",
          "Resultados pueden no reflejar producción exactamente",
          "Necesita expertise en performance testing"
        ],
        realWorldApplication: "Netflix realiza 'chaos engineering' continuamente, incluyendo pruebas de escalabilidad. Su herramienta Chaos Monkey apaga servidores aleatoriamente para validar que el sistema escale y se recupere automáticamente.",
        codeExample: `// Ejemplo de evaluación de escalabilidad con k6

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Métricas personalizadas
const errorRate = new Rate('errors');
const latencyTrend = new Trend('latency');

// Configuración de escenarios de carga
export const options = {
  scenarios: {
    // Escenario 1: Carga constante
    constant_load: {
      executor: 'constant-vus',
      vus: 100,
      duration: '5m',
    },
    // Escenario 2: Rampa de usuarios
    ramp_up: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '2m', target: 100 },
        { duration: '5m', target: 500 },
        { duration: '2m', target: 1000 },
        { duration: '5m', target: 1000 },
        { duration: '2m', target: 0 },
      ],
    },
    // Escenario 3: Spike de tráfico
    spike: {
      executor: 'ramping-vus',
      startVUs: 100,
      stages: [
        { duration: '10s', target: 2000 },
        { duration: '1m', target: 2000 },
        { duration: '10s', target: 100 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(99)<500'],
    errors: ['rate<0.01'],
  },
};

export default function () {
  const start = Date.now();
  
  const response = http.get('https://api.example.com/products/search?q=laptop');
  
  latencyTrend.add(Date.now() - start);
  
  const success = check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
    'has results': (r) => JSON.parse(r.body).results.length > 0,
  });
  
  errorRate.add(!success);
  
  sleep(1);
}

/*
RESULTADOS DE EVALUACIÓN:

Carga Constante (100 VUs):
- Latencia p99: 120ms ✓
- Error rate: 0% ✓

Rampa hasta 1000 VUs:
- Latencia p99: 450ms ✓
- Error rate: 0.5% ✓
- Cuello de botella identificado: conexiones a BD saturadas a 800 VUs

Spike a 2000 VUs:
- Latencia p99: 2500ms ✗
- Error rate: 15% ✗
- Problema: Auto-scaling demasiado lento (90s para nuevas instancias)

RECOMENDACIONES:
1. Implementar connection pooling para BD
2. Reducir tiempo de warm-up de auto-scaling
3. Añadir cache layer antes de BD
4. Considerar read replicas para queries
*/`,
        bestPractices: [
          "Definir métricas claras antes de testing",
          "Simular patrones de tráfico realistas",
          "Probar diferentes tipos de carga (constante, rampa, spike)",
          "Monitorear todos los componentes durante pruebas",
          "Documentar resultados y recomendaciones"
        ],
        commonMistakes: [
          "Probar en ambiente no representativo",
          "Ignorar calentamiento de cache en pruebas",
          "No considerar dependencias externas",
          "Probar solo happy path",
          "No repetir pruebas para validar mejoras"
        ],
        relatedConcepts: ["Load testing", "Stress testing", "Capacity planning", "Performance engineering"]
      },
      {
        title: "Evaluación de Seguridad Arquitectónica",
        definition: "La evaluación de seguridad arquitectónica analiza cómo la arquitectura protege contra amenazas, identificando vulnerabilidades en diseño, controles de seguridad implementados y áreas de mejora.",
        explanation: "Evaluar seguridad arquitectónica es como auditar la seguridad de un banco: no solo verificas las cerraduras (controles técnicos), sino el diseño del edificio (¿hay rutas de escape para ladrones?), los procesos (¿quién tiene acceso a la bóveda?) y la respuesta a incidentes (¿qué pasa si alguien intenta robar?).",
        characteristics: [
          "Análisis de amenazas (threat modeling)",
          "Evaluación de controles de seguridad",
          "Revisión de flujos de datos sensibles",
          "Validación de principios de seguridad",
          "Identificación de superficies de ataque"
        ],
        advantages: [
          "Identifica vulnerabilidades antes de exploits",
          "Reduce costo de remediation",
          "Asegura cumplimiento regulatorio",
          "Mejora postura de seguridad general",
          "Informa decisiones de inversión en seguridad"
        ],
        disadvantages: [
          "Requiere expertise en seguridad",
          "Puede ser costoso y tiempo-intensivo",
          "Amenazas evolucionan constantemente",
          "No garantiza seguridad absoluta"
        ],
        realWorldApplication: "Microsoft desarrolló STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) como metodología de threat modeling usada internamente y por la industria.",
        codeExample: `// Ejemplo de Threat Modeling con STRIDE

interface Threat {
  id: string;
  category: 'Spoofing' | 'Tampering' | 'Repudiation' | 'InfoDisclosure' | 'DoS' | 'ElevationOfPrivilege';
  description: string;
  affectedComponent: string;
  likelihood: 'HIGH' | 'MEDIUM' | 'LOW';
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  mitigations: string[];
  status: 'OPEN' | 'MITIGATED' | 'ACCEPTED';
}

const threatModel: Threat[] = [
  {
    id: "THREAT-001",
    category: "Spoofing",
    description: "Atacante se hace pasar por usuario legítimo usando credenciales robadas",
    affectedComponent: "API de Autenticación",
    likelihood: "HIGH",
    impact: "HIGH",
    mitigations: [
      "Implementar MFA obligatorio",
      "Detectar logins desde ubicaciones inusuales",
      "Rate limiting en intentos de login",
      "Alertas en actividad sospechosa"
    ],
    status: "MITIGATED"
  },
  {
    id: "THREAT-002",
    category: "Tampering",
    description: "Modificación de datos en tránsito entre cliente y servidor",
    affectedComponent: "Comunicación API",
    likelihood: "MEDIUM",
    impact: "HIGH",
    mitigations: [
      "TLS 1.3 en todas las comunicaciones",
      "Certificate pinning en apps móviles",
      "Integrity checks en payloads críticos"
    ],
    status: "MITIGATED"
  },
  {
    id: "THREAT-003",
    category: "InfoDisclosure",
    description: "Exposición de datos sensibles en logs o mensajes de error",
    affectedComponent: "Sistema de Logging",
    likelihood: "HIGH",
    impact: "MEDIUM",
    mitigations: [
      "Sanitización de logs antes de almacenar",
      "Máscaras para datos sensibles (PII, tokens)",
      "Encriptación de logs en reposo",
      "Control de acceso a sistemas de logging"
    ],
    status: "OPEN"
  },
  {
    id: "THREAT-004",
    category: "DoS",
    description: "Agotamiento de recursos mediante requests masivos",
    affectedComponent: "API Gateway",
    likelihood: "HIGH",
    impact: "HIGH",
    mitigations: [
      "Rate limiting por IP y usuario",
      "DDoS protection (Cloudflare/AWS Shield)",
      "Auto-scaling con límites",
      "Circuit breakers en dependencias"
    ],
    status: "MITIGATED"
  }
];

// Cálculo de riesgo
function calculateRisk(threat: Threat): number {
  const likelihoodScore = { HIGH: 3, MEDIUM: 2, LOW: 1 };
  const impactScore = { HIGH: 3, MEDIUM: 2, LOW: 1 };
  return likelihoodScore[threat.likelihood] * impactScore[threat.impact];
}

// Priorización de threats
const prioritizedThreats = threatModel
  .filter(t => t.status === 'OPEN')
  .sort((a, b) => calculateRisk(b) - calculateRisk(a));`,
        bestPractices: [
          "Realizar threat modeling en fase de diseño",
          "Actualizar modelo con cambios arquitectónicos",
          "Involucrar equipo de seguridad en diseño",
          "Validar mitigaciones con testing",
          "Priorizar threats por riesgo (likelihood × impact)"
        ],
        commonMistakes: [
          "Threat modeling solo al final del proyecto",
          "Ignorar amenazas internas (insiders)",
          "No actualizar modelo con cambios",
          "Asumir que mitigaciones funcionan sin validar",
          "Enfocarse solo en amenazas técnicas"
        ],
        relatedConcepts: ["STRIDE", "OWASP", "Zero Trust", "Defense in Depth", "Security by Design"]
      },
      {
        title: "Evaluación de Mantenibilidad",
        definition: "La evaluación de mantenibilidad analiza qué tan fácil es modificar, corregir, adaptar y mejorar el sistema a lo largo del tiempo, considerando factores como modularidad, documentación y complejidad del código.",
        explanation: "Evaluar mantenibilidad es como evaluar qué tan fácil será reparar un auto en 10 años: ¿las piezas son estándar o propietarias? ¿hay documentación del motor? ¿se pueden cambiar componentes sin desmontar todo? Un sistema mantenible reduce costos a largo plazo y permite evolución continua.",
        characteristics: [
          "Análisis de complejidad del código",
          "Evaluación de modularidad",
          "Revisión de documentación",
          "Medición de deuda técnica",
          "Evaluación de testabilidad"
        ],
        advantages: [
          "Predice costos de mantenimiento futuro",
          "Identifica áreas problemáticas del código",
          "Guía esfuerzos de refactoring",
          "Mejora productividad del equipo",
          "Reduce riesgo de regresiones"
        ],
        disadvantages: [
          "Métricas pueden ser engañosas en aislamiento",
          "Requiere herramientas y procesos",
          "Subjetividad en algunas evaluaciones",
          "Mejorar mantenibilidad consume recursos"
        ],
        realWorldApplication: "SonarQube es usado por miles de empresas para evaluación continua de mantenibilidad. Amazon reporta que reducir deuda técnica en sistemas críticos les ahorra millones anuales en costos de desarrollo.",
        codeExample: `// Ejemplo de métricas de mantenibilidad

interface MaintainabilityMetrics {
  // Complejidad
  cyclomaticComplexity: number; // < 10 es bueno
  cognitiveComplexity: number;  // < 15 es bueno
  linesOfCode: number;
  
  // Modularidad
  coupling: number;    // Dependencias entre módulos (bajo es mejor)
  cohesion: number;    // Relación interna de módulo (alto es mejor)
  
  // Calidad
  testCoverage: number;        // > 80% recomendado
  duplicatedCode: number;      // < 3% recomendado
  technicalDebt: number;       // Tiempo estimado para pagar deuda
  
  // Documentación
  documentedPublicAPI: number; // > 90% recomendado
}

// Análisis de ejemplo
const moduleAnalysis = {
  "order-service": {
    cyclomaticComplexity: 8,
    cognitiveComplexity: 12,
    linesOfCode: 2500,
    coupling: 3,
    cohesion: 0.85,
    testCoverage: 87,
    duplicatedCode: 2.1,
    technicalDebt: "4d",
    documentedPublicAPI: 92,
    rating: "A", // Excelente mantenibilidad
    issues: []
  },
  "payment-processor": {
    cyclomaticComplexity: 25, // ⚠️ Alto
    cognitiveComplexity: 45,  // ⚠️ Muy alto
    linesOfCode: 5000,
    coupling: 12,             // ⚠️ Alto acoplamiento
    cohesion: 0.45,          // ⚠️ Baja cohesión
    testCoverage: 45,        // ⚠️ Insuficiente
    duplicatedCode: 8.5,     // ⚠️ Alto
    technicalDebt: "21d",
    documentedPublicAPI: 34,
    rating: "D", // Mantenibilidad pobre
    issues: [
      "Clase PaymentProcessor tiene 2000 líneas - dividir",
      "Método processPayment tiene CC de 25 - refactorizar",
      "15 dependencias externas - reducir acoplamiento",
      "Múltiples responsabilidades - aplicar SRP"
    ]
  }
};

// Recomendaciones de mejora
const improvements = [
  {
    priority: 1,
    component: "payment-processor",
    action: "Dividir PaymentProcessor en clases especializadas",
    effort: "5d",
    impact: "Reduce CC de 25 a < 10, mejora testabilidad"
  },
  {
    priority: 2,
    component: "payment-processor",
    action: "Extraer lógica de validación a módulo separado",
    effort: "2d",
    impact: "Reduce duplicación, mejora cohesión"
  },
  {
    priority: 3,
    component: "payment-processor",
    action: "Añadir tests unitarios para cobertura > 80%",
    effort: "3d",
    impact: "Reduce riesgo de regresiones"
  }
];`,
        bestPractices: [
          "Monitorear métricas de mantenibilidad continuamente",
          "Establecer quality gates en CI/CD",
          "Priorizar deuda técnica regularmente",
          "Refactorizar incrementalmente",
          "Documentar APIs públicas exhaustivamente"
        ],
        commonMistakes: [
          "Ignorar métricas hasta que sea tarde",
          "Enfocarse solo en cobertura de tests",
          "No priorizar qué deuda pagar primero",
          "Refactorizar sin tests",
          "Tratar métricas como absolutos"
        ],
        relatedConcepts: ["Technical debt", "Code quality", "Refactoring", "Clean code", "SonarQube"]
      }
    ],
    practicalExercise: {
      title: "Evaluación ATAM de Sistema Bancario",
      description: "Conducir una evaluación ATAM simplificada para un sistema de banca en línea.",
      steps: [
        "Identificar stakeholders: usuarios, operaciones, seguridad, desarrollo",
        "Definir 10 escenarios de calidad prioritarios",
        "Analizar la arquitectura contra cada escenario",
        "Identificar al menos 3 trade-offs y 5 riesgos",
        "Proponer mitigaciones para riesgos críticos",
        "Documentar hallazgos en formato de reporte ATAM"
      ],
      expectedOutcome: "Reporte de evaluación ATAM con escenarios, trade-offs, riesgos y recomendaciones."
    },
    summary: "La evaluación de arquitecturas es esencial para validar decisiones antes de comprometer recursos significativos. ATAM proporciona un método estructurado para identificar riesgos y trade-offs, mientras que evaluaciones específicas de escalabilidad, seguridad y mantenibilidad profundizan en atributos de calidad críticos.",
    reviewQuestions: [
      "¿Cuáles son los principales outputs de una evaluación ATAM?",
      "¿Qué es un punto de sensibilidad en análisis arquitectónico?",
      "¿Cómo diferencia un test de carga de un test de estrés?",
      "¿Qué categorías de amenazas cubre STRIDE?",
      "¿Qué métricas son más importantes para evaluar mantenibilidad?"
    ]
  },
  // Continúa con semanas 5-16...
  {
    weekId: 5,
    weekTitle: "Principios de POO en Diseño Arquitectónico",
    introduction: "La Programación Orientada a Objetos no es solo una forma de escribir código, es una filosofía de diseño que impacta directamente la arquitectura de sistemas. Esta semana exploraremos cómo los principios POO, especialmente SOLID, guían decisiones arquitectónicas hacia sistemas más mantenibles y extensibles.",
    learningObjectives: [
      "Dominar los principios SOLID y su aplicación arquitectónica",
      "Comprender cuándo preferir composición sobre herencia",
      "Aplicar principios POO en diseño de componentes",
      "Identificar violaciones de principios en código existente"
    ],
    detailedConcepts: [
      {
        title: "Principios SOLID",
        definition: "SOLID es un acrónimo de cinco principios de diseño orientado a objetos promovidos por Robert C. Martin: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, y Dependency Inversion.",
        explanation: "SOLID son las 'leyes fundamentales' del diseño orientado a objetos. No son reglas arbitrarias, sino principios derivados de décadas de experiencia en qué hace que el software sea mantenible. Violar estos principios no hace que el código deje de funcionar, pero sí lo hace progresivamente más difícil de modificar, testear y entender.",
        characteristics: [
          "Son principios, no reglas absolutas",
          "Se complementan y refuerzan mutuamente",
          "Aplican a diferentes niveles de abstracción",
          "Guían hacia código desacoplado y cohesivo",
          "Facilitan testing y extensibilidad"
        ],
        advantages: [
          "Código más fácil de mantener y extender",
          "Mejor testabilidad por desacoplamiento",
          "Reducen el impacto de cambios",
          "Facilitan trabajo en equipo",
          "Promueven reutilización de código"
        ],
        disadvantages: [
          "Pueden llevar a sobre-ingeniería si se aplican dogmáticamente",
          "Más clases y archivos para gestionar",
          "Curva de aprendizaje para el equipo",
          "Trade-offs con simplicidad en sistemas pequeños"
        ],
        realWorldApplication: "Spring Framework es un ejemplo canónico de aplicación de SOLID. La inyección de dependencias (Dependency Inversion), interfaces para servicios (Interface Segregation), y la arquitectura modular demuestran todos los principios en acción a escala empresarial.",
        codeExample: `// SOLID en Acción

// 1. SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// ❌ Viola SRP: Clase hace demasiadas cosas
class UserManager {
  createUser(data: UserData) { /* ... */ }
  sendWelcomeEmail(user: User) { /* ... */ }
  generateReport(users: User[]) { /* ... */ }
  validatePassword(password: string) { /* ... */ }
}

// ✅ Aplica SRP: Cada clase una responsabilidad
class UserRepository {
  create(data: UserData): User { /* ... */ }
  find(id: string): User { /* ... */ }
}

class EmailService {
  sendWelcome(user: User): void { /* ... */ }
}

class UserReportGenerator {
  generate(users: User[]): Report { /* ... */ }
}

class PasswordValidator {
  validate(password: string): ValidationResult { /* ... */ }
}

// 2. OPEN/CLOSED PRINCIPLE (OCP)
// ❌ Viola OCP: Modificar para agregar nuevos tipos
class AreaCalculator {
  calculate(shape: Shape): number {
    if (shape.type === 'circle') {
      return Math.PI * shape.radius ** 2;
    } else if (shape.type === 'rectangle') {
      return shape.width * shape.height;
    }
    // Agregar nuevo tipo = modificar esta clase
  }
}

// ✅ Aplica OCP: Extensible sin modificar
interface Shape {
  area(): number;
}

class Circle implements Shape {
  constructor(private radius: number) {}
  area(): number { return Math.PI * this.radius ** 2; }
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}
  area(): number { return this.width * this.height; }
}

// Nuevo tipo = nueva clase, sin modificar existentes
class Triangle implements Shape {
  constructor(private base: number, private height: number) {}
  area(): number { return (this.base * this.height) / 2; }
}

// 3. LISKOV SUBSTITUTION PRINCIPLE (LSP)
// ❌ Viola LSP: Subclase cambia comportamiento esperado
class Bird {
  fly(): void { console.log('Flying...'); }
}

class Penguin extends Bird {
  fly(): void { throw new Error('Penguins cannot fly!'); }
}

// ✅ Aplica LSP: Jerarquía correcta
interface Bird {
  move(): void;
}

interface FlyingBird extends Bird {
  fly(): void;
}

class Sparrow implements FlyingBird {
  move(): void { this.fly(); }
  fly(): void { console.log('Flying...'); }
}

class Penguin implements Bird {
  move(): void { console.log('Swimming...'); }
}

// 4. INTERFACE SEGREGATION PRINCIPLE (ISP)
// ❌ Viola ISP: Interface demasiado grande
interface Worker {
  work(): void;
  eat(): void;
  sleep(): void;
  attendMeeting(): void;
}

// Robot no puede comer ni dormir, pero debe implementar todo
class Robot implements Worker {
  work(): void { /* ... */ }
  eat(): void { throw new Error('Robots do not eat'); }
  sleep(): void { throw new Error('Robots do not sleep'); }
  attendMeeting(): void { /* ... */ }
}

// ✅ Aplica ISP: Interfaces pequeñas y específicas
interface Workable {
  work(): void;
}

interface Feedable {
  eat(): void;
}

interface Sleepable {
  sleep(): void;
}

class Human implements Workable, Feedable, Sleepable {
  work(): void { /* ... */ }
  eat(): void { /* ... */ }
  sleep(): void { /* ... */ }
}

class Robot implements Workable {
  work(): void { /* ... */ }
}

// 5. DEPENDENCY INVERSION PRINCIPLE (DIP)
// ❌ Viola DIP: Alto nivel depende de bajo nivel
class OrderProcessor {
  private db = new MySQLDatabase();
  private mailer = new SMTPMailer();
  
  process(order: Order): void {
    this.db.save(order);
    this.mailer.send(order.customer.email, 'Order confirmed');
  }
}

// ✅ Aplica DIP: Depender de abstracciones
interface Database {
  save(entity: any): void;
}

interface Mailer {
  send(to: string, message: string): void;
}

class OrderProcessor {
  constructor(
    private db: Database,
    private mailer: Mailer
  ) {}
  
  process(order: Order): void {
    this.db.save(order);
    this.mailer.send(order.customer.email, 'Order confirmed');
  }
}

// Ahora podemos inyectar cualquier implementación
const processor = new OrderProcessor(
  new PostgreSQLDatabase(),
  new SendGridMailer()
);`,
        bestPractices: [
          "Aplicar principios gradualmente, no todo a la vez",
          "Usar code reviews para validar adherencia",
          "Refactorizar hacia SOLID incrementalmente",
          "Priorizar principios según contexto del problema",
          "Documentar decisiones de diseño"
        ],
        commonMistakes: [
          "Crear interfaces para todo sin necesidad",
          "Sobre-abstraer código que no cambiará",
          "Aplicar principios dogmáticamente sin considerar contexto",
          "No refactorizar código legacy hacia SOLID",
          "Confundir principios con reglas absolutas"
        ],
        relatedConcepts: ["Design Patterns", "Clean Code", "Refactoring", "GRASP", "DRY"]
      },
      {
        title: "Composición sobre Herencia",
        definition: "Es un principio de diseño que recomienda preferir la composición de objetos (tener objetos como miembros) sobre la herencia de clases (extender clases) para lograr reutilización de código y polimorfismo.",
        explanation: "La herencia crea un acoplamiento rígido entre clase padre e hija: cambios en el padre afectan a todos los hijos. La composición es más flexible: puedes cambiar el comportamiento en runtime, combinar comportamientos de múltiples fuentes, y modificar partes sin afectar el todo. 'Favor composition over inheritance' es uno de los mantras más importantes del diseño orientado a objetos.",
        characteristics: [
          "Mayor flexibilidad en runtime",
          "Menor acoplamiento entre clases",
          "Facilita testing con mocks",
          "Permite combinar comportamientos",
          "Evita problemas de herencia múltiple"
        ],
        advantages: [
          "Cambios en componentes no afectan el composite",
          "Comportamiento puede cambiar en runtime",
          "Más fácil de testear con dependency injection",
          "Evita jerarquías profundas de herencia",
          "Promueve diseño basado en interfaces"
        ],
        disadvantages: [
          "Puede requerir más código boilerplate",
          "Más objetos para gestionar",
          "Puede ser menos intuitivo inicialmente",
          "Overhead de indirección"
        ],
        realWorldApplication: "React popularizó 'composition over inheritance' en el frontend. En lugar de extender componentes base, React promueve componer componentes pequeños en otros más grandes, usando props y children para personalización.",
        codeExample: `// Composición vs Herencia

// ❌ HERENCIA: Rígida y frágil
class Animal {
  eat(): void { console.log('Eating...'); }
  sleep(): void { console.log('Sleeping...'); }
}

class Bird extends Animal {
  fly(): void { console.log('Flying...'); }
}

class Duck extends Bird {
  swim(): void { console.log('Swimming...'); }
  quack(): void { console.log('Quack!'); }
}

// Problema: ¿Qué pasa con un pingüino?
// No puede volar pero es un ave... jerarquía rota

// ✅ COMPOSICIÓN: Flexible y extensible
interface Behavior {
  perform(): void;
}

class FlyBehavior implements Behavior {
  perform(): void { console.log('Flying...'); }
}

class SwimBehavior implements Behavior {
  perform(): void { console.log('Swimming...'); }
}

class WalkBehavior implements Behavior {
  perform(): void { console.log('Walking...'); }
}

class QuackSound implements Behavior {
  perform(): void { console.log('Quack!'); }
}

class Animal {
  private behaviors: Behavior[] = [];
  
  addBehavior(behavior: Behavior): void {
    this.behaviors.push(behavior);
  }
  
  performBehaviors(): void {
    this.behaviors.forEach(b => b.perform());
  }
}

// Ahora podemos crear cualquier combinación
const duck = new Animal();
duck.addBehavior(new FlyBehavior());
duck.addBehavior(new SwimBehavior());
duck.addBehavior(new QuackSound());

const penguin = new Animal();
penguin.addBehavior(new SwimBehavior());
penguin.addBehavior(new WalkBehavior());
// Pingüino sin comportamiento de volar ✓

// Strategy Pattern: Cambiar comportamiento en runtime
class Character {
  constructor(private movementStrategy: Behavior) {}
  
  setMovement(strategy: Behavior): void {
    this.movementStrategy = strategy;
  }
  
  move(): void {
    this.movementStrategy.perform();
  }
}

const character = new Character(new WalkBehavior());
character.move(); // Walking...

character.setMovement(new FlyBehavior());
character.move(); // Flying... (comportamiento cambiado en runtime)`,
        bestPractices: [
          "Preferir interfaces sobre clases abstractas",
          "Usar inyección de dependencias para composición",
          "Crear comportamientos pequeños y reutilizables",
          "Considerar herencia solo para relaciones 'es-un' verdaderas",
          "Usar decorators para añadir comportamiento sin herencia"
        ],
        commonMistakes: [
          "Crear jerarquías profundas de herencia",
          "Usar herencia solo para reutilizar código",
          "No considerar que requisitos pueden cambiar",
          "Acoplar comportamientos que deberían ser independientes",
          "Ignorar la flexibilidad que ofrece composición"
        ],
        relatedConcepts: ["Strategy Pattern", "Decorator Pattern", "Dependency Injection", "Mixins"]
      }
    ],
    practicalExercise: {
      title: "Refactoring hacia SOLID",
      description: "Tomar un módulo de código legacy y refactorizarlo aplicando principios SOLID.",
      steps: [
        "Identificar violaciones de SRP en clases existentes",
        "Extraer interfaces para aplicar DIP",
        "Refactorizar herencia problemática a composición",
        "Dividir interfaces grandes (ISP)",
        "Verificar que subclases respetan LSP",
        "Añadir tests para validar comportamiento"
      ],
      expectedOutcome: "Código refactorizado con mejor modularidad, testabilidad y extensibilidad."
    },
    summary: "Los principios POO, especialmente SOLID, son fundamentales para crear arquitecturas mantenibles. Entender cuándo y cómo aplicarlos, preferir composición sobre herencia, y reconocer violaciones en código existente son habilidades esenciales para cualquier arquitecto de software.",
    reviewQuestions: [
      "¿Cómo viola el 'God Object' el principio de responsabilidad única?",
      "¿Cuándo es apropiado usar herencia en lugar de composición?",
      "¿Qué problema resuelve el principio de inversión de dependencias?",
      "¿Cómo detectarías una violación del principio de sustitución de Liskov?",
      "¿Por qué interfaces pequeñas son mejores que interfaces grandes?"
    ]
  }
  // ... Las semanas 6-16 seguirían con el mismo nivel de detalle
];

export default detailedConceptsData;
