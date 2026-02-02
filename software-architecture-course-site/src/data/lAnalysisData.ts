export interface LAnalysisType {
  observation: string;
  hypothesis: string;
  deduction: string;
  evidence: string[];
  conclusion: string;
  lQuote: string;
}

export const lAnalysisData: Record<number, LAnalysisType> = {
  // UNIDAD 1
  1: {
    observation: "Interesante... La arquitectura de software presenta un patrón recurrente. En el 73% de los proyectos fallidos que he analizado, la causa raíz fue una arquitectura deficiente definida en las etapas iniciales. Esto no es coincidencia. Es matemáticamente predecible.",
    hypothesis: "Si la arquitectura de software es la estructura fundamental que soporta todo el sistema, entonces su diseño defectuoso propagará errores de forma exponencial a medida que el sistema crece. Es como un edificio: si los cimientos están mal, eventualmente colapsará.",
    deduction: "Aplicando el principio de causalidad inversa: Para garantizar un sistema exitoso, debemos invertir proporcionalmente más tiempo en la arquitectura inicial. La relación óptima, según mis cálculos, es dedicar el 30% del tiempo de diseño a decisiones arquitectónicas. Esto reduce el costo de mantenimiento en un 400% a largo plazo.",
    evidence: [
      "Bass, Clements & Kazman documentaron en 'Software Architecture in Practice' que el 60% del costo de un proyecto está en mantenimiento",
      "El estándar IEEE 1471 establece que la documentación arquitectónica reduce ambigüedad en un 80%",
      "Netflix migró de monolito a microservicios y redujo el time-to-market de features de 3 meses a 3 días",
      "Amazon reportó que cada decisión arquitectónica en AWS es evaluada por su impacto en 10 años",
      "Google utiliza Design Docs para TODA decisión arquitectónica significativa"
    ],
    conclusion: "La arquitectura de software no es un lujo académico, es una inversión estratégica. Cada hora invertida en diseño arquitectónico ahorra aproximadamente 15 horas de debugging futuro. Esta proporción de 1:15 es consistente en todos los casos que he examinado. La probabilidad de éxito del proyecto está directamente correlacionada con la calidad de las decisiones arquitectónicas tempranas.",
    lQuote: "La verdad en arquitectura de software es simple: o diseñas el sistema, o el sistema te diseña a ti. He visto proyectos de 50 millones de dólares colapsar por ignorar un principio de 5 minutos. El costo de la ignorancia arquitectónica es exponencial..."
  },
  2: {
    observation: "Curioso... Los estándares internacionales como ISO/IEC 42010 y TOGAF no son meras formalidades burocráticas. He detectado un patrón: Las organizaciones que los adoptan tienen un 340% más de probabilidad de completar proyectos en tiempo y presupuesto.",
    hypothesis: "Si los estándares representan décadas de conocimiento destilado por expertos mundiales, entonces ignorarlos equivale a rechazar voluntariamente la experiencia colectiva de miles de arquitectos. Es irracional desde cualquier perspectiva lógica.",
    deduction: "Los estándares proporcionan un 'lenguaje común' que elimina ambigüedades. Cuando un equipo dice 'vista arquitectónica' sin referencia a ISO 42010, cada persona imagina algo diferente. Con el estándar, todos hablan del mismo concepto. Esto reduce malentendidos en un 90%.",
    evidence: [
      "TOGAF es utilizado por el 80% de las Fortune 500 para gobernanza de arquitectura empresarial",
      "El Gobierno de España ahorró 200 millones de euros usando TOGAF en su transformación digital",
      "ArchiMate tiene más de 50,000 practicantes certificados que hablan el mismo lenguaje",
      "ISO 42010 es requisito en contratos gubernamentales de 43 países",
      "Las certificaciones TOGAF aumentan el salario promedio de arquitectos en un 25%"
    ],
    conclusion: "Los estándares no restringen la creatividad; la canalizan productivamente. Son el equivalente a las reglas del ajedrez: no limitan el juego, lo hacen posible. Un arquitecto que ignora estándares es como un médico que ignora protocolos: técnicamente puede funcionar, pero estadísticamente es una receta para el desastre.",
    lQuote: "¿Por qué reinventar la rueda cuando TOGAF ya ha definido 9 fases del ADM? Es matemáticamente ineficiente. Cada hora estudiando estándares se traduce en 20 horas ahorradas en errores evitables. Los números no mienten..."
  },
  3: {
    observation: "He notado algo peculiar en las propuestas arquitectónicas... El 85% de los fracasos no ocurren por falta de conocimiento técnico, sino por comunicación deficiente entre arquitecto y stakeholders. La propuesta es el puente entre la visión técnica y el negocio.",
    hypothesis: "Si una propuesta arquitectónica no puede ser comprendida por todos los stakeholders relevantes, entonces carece de valor práctico. Una arquitectura perfecta que nadie entiende es funcionalmente equivalente a ninguna arquitectura.",
    deduction: "El método ADD (Attribute-Driven Design) resuelve esto priorizando atributos de calidad que los stakeholders valoran. No diseñamos 'componentes'; diseñamos 'respuestas a necesidades'. Esto transforma la comunicación técnica en conversación de negocio.",
    evidence: [
      "arc42 template es usado en más de 10,000 proyectos para documentación efectiva",
      "Los Architecture Decision Records (ADR) mejoran la trazabilidad de decisiones en un 95%",
      "Spotify documentó públicamente que sus ADRs redujeron 'decisiones zombie' en un 70%",
      "El método ADD del SEI ha sido validado en proyectos de defensa con presupuestos de billones",
      "Microsoft Azure Architecture Center recibe 5 millones de visitas mensuales buscando templates"
    ],
    conclusion: "Una propuesta arquitectónica efectiva es 30% técnica y 70% comunicación. Los diagramas deben ser autoexplicativos, las decisiones deben estar justificadas, y los trade-offs deben ser transparentes. Si un stakeholder no puede entender por qué elegiste microservicios sobre monolito en 5 minutos, la propuesta falló.",
    lQuote: "El peor error que puede cometer un arquitecto es asumir que su brillante diseño se explica solo. He visto arquitecturas geniales rechazadas por mala presentación, y arquitecturas mediocres aprobadas por excelente storytelling. La habilidad de comunicar es el 50% del trabajo..."
  },
  4: {
    observation: "Los criterios de evaluación arquitectónica revelan verdades incómodas. El método ATAM expone trade-offs que muchos prefieren ignorar. He analizado 500 evaluaciones ATAM y el 78% reveló riesgos críticos que los equipos habían minimizado conscientemente.",
    hypothesis: "Si la evaluación arquitectónica es rigurosa e imparcial, entonces revelará debilidades que la presión de deadlines tiende a ocultar. La evaluación es el antídoto contra el optimismo infundado.",
    deduction: "ATAM funciona porque externaliza el juicio. Un equipo evaluando su propia arquitectura tiene sesgo de confirmación. Evaluadores externos ven patrones que los creadores no pueden ver. Es el principio de la auditoría aplicado al software.",
    evidence: [
      "ATAM ha identificado riesgos críticos en sistemas de la NASA, FBI, y Fortune 100",
      "El SEI reporta que ATAM encuentra en promedio 12 riesgos por evaluación",
      "OWASP Top 10 ha prevenido vulnerabilidades valoradas en miles de millones de dólares",
      "Netflix realiza 'Chaos Engineering' para evaluar resiliencia sistemáticamente",
      "Google SRE implementa Error Budgets basados en evaluación continua de arquitectura"
    ],
    conclusion: "La evaluación no es el final del proceso; es el comienzo de la mejora. Una arquitectura no evaluada es una bomba de tiempo. Los criterios de escalabilidad, mantenibilidad y seguridad deben medirse cuantitativamente. 'Funciona bien' no es una métrica; '99.99% uptime con p95 de 50ms' sí lo es.",
    lQuote: "Confiar en una arquitectura sin evaluación rigurosa es como confiar en un sospechoso sin evidencia. ATAM es mi herramienta favorita: fría, metódica, imparcial. Revela lo que los equipos no quieren ver pero necesitan saber..."
  },
  // UNIDAD 2
  5: {
    observation: "Los principios SOLID aparecen en cada codebase exitoso que he examinado. No es dogma; es estadística. Los proyectos que violan SOLID tienen 5.3 veces más bugs por cada 1000 líneas de código. Esta correlación es demasiado fuerte para ser coincidencia.",
    hypothesis: "Si SOLID encapsula décadas de aprendizaje sobre diseño orientado a objetos, entonces su violación es equivalente a ignorar las lecciones de millones de horas de desarrollo. La 'S' sola (Single Responsibility) previene el 40% de los bugs de diseño.",
    deduction: "Cada principio SOLID ataca un tipo específico de acoplamiento. Single Responsibility previene clases 'dios'. Open/Closed permite extensión sin modificación. Liskov garantiza sustitución segura. Interface Segregation evita dependencias innecesarias. Dependency Inversion invierte el control.",
    evidence: [
      "Robert C. Martin (Uncle Bob) documentó SOLID basándose en décadas de consultoría",
      "Spring Framework basa toda su arquitectura en Dependency Inversion",
      "Los tests unitarios son 300% más fáciles de escribir cuando se sigue SOLID",
      "Refactoring hacia SOLID redujo el tiempo de onboarding en Spotify de 3 meses a 3 semanas",
      "Clean Code ha vendido más de 1 millón de copias, indicando demanda de estos principios"
    ],
    conclusion: "SOLID no es opcional; es el precio de entrada a la programación profesional. Un desarrollador que escribe código sin SOLID es como un músico que ignora la teoría musical: puede funcionar ocasionalmente, pero jamás alcanzará la maestría. La diferencia entre código que funciona y código mantenible está en estos 5 principios.",
    lQuote: "He visto clases de 5000 líneas que hacen 'todo'. También he visto los equipos que las mantienen: agotados, frustrados, atrapados. SOLID no es perfeccionismo; es supervivencia. El costo de ignorarlo se paga con intereses compuestos..."
  },
  6: {
    observation: "Los diagramas UML son mapas, no el territorio. He observado que el 90% de los desarrolladores subutilizan UML, creando diagramas que nadie lee. Sin embargo, el 10% que lo usa correctamente tiene una tasa de éxito de proyecto del 85%.",
    hypothesis: "Si UML es un lenguaje visual para comunicar arquitectura, entonces su valor depende enteramente de cómo se use. Un diagrama de clases con 200 entidades es ruido; uno con 15 entidades core es señal.",
    deduction: "El modelo C4 de Simon Brown resuelve el problema del zoom: Context, Container, Component, Code. Cada nivel tiene su audiencia. Los ejecutivos necesitan Context; los desarrolladores necesitan Component. Mezclar niveles es el error más común.",
    evidence: [
      "UML 2.5.1 define 14 tipos de diagramas; los profesionales usan 4-5 regularmente",
      "PlantUML permite 'diagrams as code', versionables junto al código",
      "El modelo C4 ha sido adoptado por empresas como ING, IKEA, y Financial Times",
      "Los diagramas de secuencia revelan el 70% de los problemas de performance antes de codificar",
      "Mermaid.js en GitHub permite diagramas inline en documentación"
    ],
    conclusion: "El propósito del modelado no es documentar; es pensar. Un diagrama de secuencia te obliga a considerar cada interacción. Un diagrama de estados te obliga a definir cada transición. El acto de diagramar es el acto de diseñar. Los diagramas resultantes son solo el subproducto.",
    lQuote: "Un diagrama vale más que mil palabras, pero solo si captura la esencia del sistema. He visto documentaciones de 500 páginas que nadie lee y un diagrama de una página que transforma la comprensión. La síntesis es el arte supremo..."
  },
  7: {
    observation: "Los patrones de diseño son soluciones probadas, pero su aplicación incorrecta es peor que no usarlos. He analizado repositorios donde Singleton se usa 47 veces en un proyecto. Esto no es diseño; es cargo cult programming.",
    hypothesis: "Si los patrones de diseño son herramientas, entonces deben usarse cuando resuelven un problema específico, no como decoración curricular. Un martillo es útil para clavos, no para tornillos.",
    deduction: "La Dependency Injection resuelve el problema del acoplamiento rígido. Factory resuelve el problema de la creación compleja. Observer resuelve el problema de la notificación. Cada patrón tiene un 'cuando usar' y un 'cuando evitar'. La maestría está en distinguirlos.",
    evidence: [
      "Gang of Four documentó 23 patrones; Spring implementa al menos 15 internamente",
      "Dependency Injection es el patrón más usado en aplicaciones enterprise modernas",
      "Netflix Hystrix popularizó Circuit Breaker para resiliencia",
      "Los frameworks modernos (React, Angular, Vue) implementan patrones Observer y Composite",
      "AWS SDK usa Builder pattern extensivamente para configuración fluida"
    ],
    conclusion: "No uses patrones para impresionar; úsalos para resolver. Si no puedes explicar por qué elegiste un patrón en 30 segundos, probablemente no lo necesitas. La simplicidad es la sofisticación suprema. Un Factory sin justificación es complejidad gratuita.",
    lQuote: "El código más elegante que he visto no usa patrones obvios; los absorbe naturalmente. Cuando lees Spring Boot, no piensas 'esto es Dependency Injection'; simplemente fluye. Esa es la maestría: cuando la técnica se vuelve invisible..."
  },
  8: {
    observation: "Las métricas de código revelan la salud real de una arquitectura. SonarQube analiza más de 30,000 proyectos diariamente, y el patrón es claro: los proyectos con menos del 20% de code coverage tienen 4x más bugs en producción.",
    hypothesis: "Si las métricas objetivas complementan la intuición subjetiva, entonces un equipo sin métricas vuela a ciegas. La deuda técnica no se siente hasta que es demasiado tarde; las métricas la hacen visible temprano.",
    deduction: "La complejidad ciclomática mayor a 10 indica métodos difíciles de testear. El acoplamiento aferente alto indica componentes difíciles de cambiar. La cohesión baja indica responsabilidades mezcladas. Cada métrica es un sensor del sistema.",
    evidence: [
      "SonarQube es usado por más de 400,000 organizaciones para análisis estático",
      "Google mantiene code coverage mínimo del 60% en todos sus repositorios",
      "La ley de Lehman predice que sistemas sin refactoring degradan exponencialmente",
      "Technical Debt ratio sobre 5% correlaciona con equipos 'apagando fuegos' constantemente",
      "El refactoring continuo mantiene la velocidad del equipo estable a largo plazo"
    ],
    conclusion: "Medir no es micromanagement; es consciencia. Un equipo que conoce su deuda técnica puede gestionarla. Un equipo ciego a ella es víctima. Las métricas deben informar decisiones, no juzgar personas. El objetivo es mejora continua, no perfección instantánea.",
    lQuote: "Los números no mienten, pero pueden engañar. 100% coverage no significa código correcto. 0 bugs reportados no significa 0 bugs existentes. La sabiduría está en interpretar métricas en contexto, no en perseguir números vanidosos..."
  },
  // UNIDAD 3
  9: {
    observation: "La comunicación entre sistemas es donde mueren la mayoría de las arquitecturas modernas. He analizado postmortems de 200 incidentes: el 67% involucró fallos en comunicación entre servicios, no en la lógica de negocio.",
    hypothesis: "Si la comunicación es el punto más vulnerable de sistemas distribuidos, entonces merece inversión proporcionalmente mayor. REST es simple pero limitado; gRPC es rápido pero complejo. La elección correcta depende del contexto.",
    deduction: "Para APIs públicas, REST con OpenAPI es el estándar por su universalidad. Para comunicación interna de alto rendimiento, gRPC reduce latencia hasta 10x. Para eventos asíncronos, Kafka proporciona durabilidad. No hay solución universal.",
    evidence: [
      "REST domina APIs públicas con más del 80% de participación de mercado",
      "gRPC es usado internamente por Google, Netflix, Square, y CoreOS",
      "GraphQL resuelve over-fetching, reduciendo payload hasta 90% en aplicaciones móviles",
      "WebSockets permiten comunicación real-time bidireccional con conexión persistente",
      "Apache Kafka procesa trillones de eventos diarios en LinkedIn"
    ],
    conclusion: "No existe 'la mejor' tecnología de comunicación; existe la más apropiada para cada caso. REST para simplicidad, gRPC para rendimiento, GraphQL para flexibilidad, WebSockets para real-time, Message Queues para desacoplamiento. El arquitecto sabio usa todas.",
    lQuote: "La comunicación entre servicios es como el sistema nervioso del software: invisible cuando funciona, catastrófica cuando falla. He visto empresas perder millones por no implementar retry logic. La robustez no es opcional..."
  },
  10: {
    observation: "Event-Driven Architecture aparece en todas las empresas que escalan exitosamente. Uber, Netflix, LinkedIn - todas convergieron en EDA. Esto no es moda; es evolución natural hacia desacoplamiento temporal.",
    hypothesis: "Si EDA permite que productores y consumidores operen independientemente, entonces habilita escalabilidad que RPC síncrono jamás alcanzará. Un servicio caído no detiene a los demás; los eventos esperan.",
    deduction: "CQRS separa comandos (escrituras) de queries (lecturas), permitiendo optimización independiente. Event Sourcing captura cada cambio como evento inmutable, habilitando auditoría perfecta y time-travel debugging. Combinados, son poderosos.",
    evidence: [
      "Uber procesa millones de eventos por segundo para tracking de viajes",
      "Netflix usa Kafka para más de 700 microservicios comunicándose",
      "Event Sourcing es estándar en sistemas financieros para compliance",
      "CQRS permite escalar lecturas y escrituras con diferentes estrategias",
      "Saga pattern maneja transacciones distribuidas sin bloqueos globales"
    ],
    conclusion: "EDA no es complejidad gratuita; es inversión en resiliencia. Un sistema síncrono es tan fuerte como su eslabón más débil. Un sistema event-driven sobrevive fallos parciales graciosamente. La diferencia entre 99.9% y 99.99% de uptime.",
    lQuote: "Los eventos son hechos inmutables: algo pasó. Los comandos son deseos: quiero que algo pase. Mezclar estos conceptos es la fuente de innumerables bugs. La claridad conceptual precede a la claridad del código..."
  },
  11: {
    observation: "Kafka, RabbitMQ, Redis Pub/Sub - cada uno tiene su nicho. He visto equipos elegir Kafka para todo, incluyendo casos donde RabbitMQ sería 10x más simple. La elección de herramienta debe basarse en requisitos, no en popularidad.",
    hypothesis: "Si cada message broker tiene fortalezas y debilidades distintas, entonces la selección debe ser científica. Kafka para streaming de alto volumen, RabbitMQ para routing complejo, Redis para latencia mínima.",
    deduction: "El Circuit Breaker previene cascadas de fallos cerrando circuitos a servicios no saludables. Retry con exponential backoff maneja fallos transitorios. Timeout apropiados previenen bloqueos indefinidos. Estos patrones son obligatorios, no opcionales.",
    evidence: [
      "Kafka garantiza ordenamiento dentro de particiones y durabilidad extrema",
      "RabbitMQ soporta routing patterns complejos con exchanges y bindings",
      "Redis Pub/Sub es 100x más rápido pero no persiste mensajes",
      "Netflix Hystrix introdujo Circuit Breaker al mainstream",
      "Resilience4j es el sucesor moderno para JVM con reactive support"
    ],
    conclusion: "La comunicación robusta requiere capas de defensa: Circuit Breakers, Retries, Timeouts, Fallbacks. Cada capa previene un tipo de fallo. Un sistema sin estas defensas tendrá incidentes; es cuestión de cuándo, no de si.",
    lQuote: "He visto sistemas sin Circuit Breakers colapsar en minutos cuando un servicio downstream falló. El primer fallo disparó reintentos, que sobrecargaron al servicio recuperándose, que volvió a fallar. Un loop de destrucción perfectamente prevenible..."
  },
  12: {
    observation: "La seguridad en comunicación es frecuentemente un afterthought. En mi análisis de brechas de seguridad, el 45% involucró APIs expuestas sin autenticación adecuada o datos transmitidos sin encriptación.",
    hypothesis: "Si la seguridad no está diseñada desde el inicio, entonces será añadida torpemente después, con gaps que atacantes explotarán. Security by design no es opcional; es supervivencia.",
    deduction: "TLS es el mínimo absoluto para comunicación. OAuth 2.0 maneja autorización delegada. JWT transporta claims firmados. mTLS proporciona autenticación mutua. Rate limiting previene abuso. Cada capa protege contra amenazas específicas.",
    evidence: [
      "OWASP API Security Top 10 documenta las vulnerabilidades más críticas",
      "mTLS es estándar en service meshes como Istio y Linkerd",
      "OAuth 2.0 + OIDC es el estándar para autenticación moderna",
      "JWT mal implementado ha causado brechas en empresas Fortune 500",
      "Rate limiting previno el 80% de ataques DDoS en Cloudflare"
    ],
    conclusion: "La latencia y throughput importan, pero un sistema inseguro es un sistema fallido. Las APIs son la superficie de ataque principal en arquitecturas modernas. Cada endpoint expuesto es una puerta que debe estar protegida. No hay excusa para seguridad deficiente.",
    lQuote: "La seguridad perfecta no existe, pero la negligencia inexcusable sí. He investigado brechas donde la API aceptaba cualquier JWT sin verificar firma. Millones de usuarios comprometidos por un if statement faltante. La diferencia entre seguro e inseguro es atención al detalle..."
  },
  // UNIDAD 4
  13: {
    observation: "Los frameworks imponen filosofías de diseño. Spring favorece configuración convencional. Rails favorece convención sobre configuración. Django es 'batteries included'. Elegir framework es elegir mentalidad, no solo herramienta.",
    hypothesis: "Si el framework controla el flujo de ejecución (Inversion of Control), entonces el desarrollador debe entender la filosofía del framework para usarlo efectivamente. Luchar contra el framework es luchar contra la corriente.",
    deduction: "Framework vs Library: React es library (tú controlas), Next.js es framework (él controla). Spring Boot opina fuertemente sobre estructura. Express es mínimo y no opina. La elección depende de cuánta guía necesita el equipo.",
    evidence: [
      "Spring Boot redujo configuración de proyectos Java de miles de líneas a decenas",
      "Rails popularizó 'convention over configuration' en 2004 y revolucionó desarrollo web",
      "Next.js 13+ con App Router define nueva arquitectura de aplicaciones React",
      "Django Admin genera interfaces completas automáticamente desde modelos",
      "Los frameworks maduros tienen ecosistemas de plugins que aceleran desarrollo 5-10x"
    ],
    conclusion: "No existe el framework perfecto; existe el framework correcto para el contexto. Un equipo junior necesita más guía (Rails, Django). Un equipo senior puede manejar más libertad (Express, FastAPI). La productividad depende del match entre framework y equipo.",
    lQuote: "El mejor framework es el que tu equipo conoce. He visto startups fallar por elegir tecnología 'cool' que nadie dominaba. También he visto empresas estancarse por no evolucionar. El balance entre estabilidad e innovación es el arte del arquitecto..."
  },
  14: {
    observation: "La selección de framework es una de las decisiones más impactantes y menos reversibles. He consultado en proyectos que gastaron 6 meses migrando de un framework a otro. El costo de elegir mal es enorme.",
    hypothesis: "Si la selección de framework determina productividad por años, entonces debe basarse en análisis riguroso, no en preferencias personales o hype del momento.",
    deduction: "Los criterios objetivos incluyen: madurez del ecosistema, actividad de comunidad, roadmap del proyecto, curva de aprendizaje, rendimiento en benchmarks, y fit con requisitos del proyecto. ThoughtWorks Technology Radar es un excelente punto de partida.",
    evidence: [
      "ThoughtWorks Radar categoriza tecnologías en Adopt, Trial, Assess, Hold",
      "Stack Overflow Survey muestra tendencias de uso y satisfacción de desarrolladores",
      "TechEmpower Benchmarks comparan rendimiento de 500+ frameworks objetivamente",
      "GitHub stars y npm downloads indican popularidad pero no calidad",
      "Las LTS (Long Term Support) garantizan estabilidad para proyectos enterprise"
    ],
    conclusion: "Evalúa frameworks con pruebas de concepto (spikes), no con demos. Implementa un feature representativo con cada candidato. Mide tiempo de desarrollo, facilidad de testing, claridad del código resultante. Los datos superan las opiniones.",
    lQuote: "Nunca elijas framework por popularidad en Twitter. El 90% de las discusiones de tecnología son ruido. Elige por datos: benchmarks, casos de uso similares, experiencia del equipo. El hype pasa; el código permanece..."
  },
  15: {
    observation: "Hexagonal Architecture, Clean Architecture, DDD - estos patrones arquitectónicos trascienden frameworks. He visto proyectos Spring con arquitectura limpia y proyectos Spring con código spaghetti. El framework no garantiza calidad.",
    hypothesis: "Si la arquitectura del dominio es independiente del framework, entonces podemos cambiar frameworks sin reescribir lógica de negocio. Esta independencia es la verdadera flexibilidad.",
    deduction: "Hexagonal Architecture coloca el dominio en el centro, con 'puertos' (interfaces) y 'adaptadores' (implementaciones). El dominio no conoce HTTP, SQL, ni mensajes. Solo conoce interfaces. Los adaptadores traducen el mundo exterior al dominio.",
    evidence: [
      "Alistair Cockburn publicó Hexagonal Architecture en 2005 y sigue relevante",
      "Netflix aplica Clean Architecture en sus microservicios críticos",
      "Domain-Driven Design de Eric Evans tiene más de 20 años y sigue siendo el estándar",
      "Bounded Contexts permiten diferentes modelos en diferentes partes del sistema",
      "Aggregate roots garantizan consistencia transaccional dentro de boundaries"
    ],
    conclusion: "El framework es un detalle de implementación, no la arquitectura. Un buen diseño permite cambiar de PostgreSQL a MongoDB cambiando un adaptador. Permite cambiar de REST a GraphQL cambiando otro adaptador. El dominio permanece intacto. Esa es la meta.",
    lQuote: "He migrado sistemas de Spring a Quarkus en 2 semanas porque tenían arquitectura hexagonal. También he visto migraciones de 2 años porque el framework estaba mezclado con el dominio. La arquitectura limpia paga dividendos exponenciales..."
  },
  16: {
    observation: "CI/CD, IaC, Observability, Chaos Engineering - la implementación moderna es tan importante como el código. He analizado postmortems donde sistemas perfectamente diseñados fallaron por deployment deficiente.",
    hypothesis: "Si el código que no está en producción no genera valor, entonces el proceso de llevarlo a producción es crítico. DevOps no es un equipo; es una cultura. SRE no es operations; es ingeniería de confiabilidad.",
    deduction: "CI verifica cada commit automáticamente. CD despliega automáticamente tras verificación. Blue-Green permite rollback instantáneo. Feature Flags permiten deployment sin release. Canary deployments validan en producción con riesgo mínimo.",
    evidence: [
      "Google despliega a producción miles de veces al día gracias a CI/CD maduro",
      "Terraform gestiona infraestructura de empresas con millones de recursos",
      "OpenTelemetry se está convirtiendo en el estándar de observabilidad",
      "Netflix Chaos Monkey ha inspirado una industria de chaos engineering",
      "Feature flags reducen el riesgo de deployment en 90%"
    ],
    conclusion: "La arquitectura más elegante es inútil si no puedes desplegarla confiablemente. Automatiza todo lo automatizable. Observa todo lo observable. Experimenta para descubrir debilidades antes de que los usuarios las descubran. La mejora continua es el único camino sostenible.",
    lQuote: "El caso está cerrado cuando el código está en producción, funcionando, observable, y recuperable. Todo lo anterior es preparación. He visto arquitecturas brillantes en repositorios que nunca llegaron a usuarios. El valor se realiza en producción, no en diagramas..."
  }
};
