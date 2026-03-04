// Base de datos estructurada del portal CDV Consulting

export const portalData = {
  productos: {
    titulo: "Productos / Servicios",
    descripcion: "Soluciones de consultoría tecnológica y automatización empresarial",
    items: [
      {
        id: "cdv-1",
        nombre: "Auditoría y Diagnóstico de Procesos",
        descripcion: "Análisis exhaustivo de procesos empresariales para identificar ineficiencias y cuantificar oportunidades de mejora",
        detalles: [
          "Mapeo de procesos actuales versus procesos ejecutados realmente",
          "Identificación de deuda técnica en infraestructura existente",
          "Análisis de fricción cognitiva en tareas operativas",
          "Cuantificación económica de ineficiencias (en euros por mes/año)",
          "Documentación en BPMN 2.0 de procesos optimizados",
          "Business case con ROI medible para justificar inversión"
        ],
        duracion: "4-8 semanas",
        palabrasClave: ["diagnóstico", "auditoría", "procesos", "análisis", "BPMN"]
      },
      {
        id: "cdv-2",
        nombre: "Diseño de Arquitectura Técnica",
        descripcion: "Diseño de sistemas robustos, escalables y soberanos basados en estándares abiertos",
        detalles: [
          "Arquitectura de integración hub-and-spoke eliminando point-to-point",
          "Seguridad por diseño con defense-in-depth (múltiples capas)",
          "Alta disponibilidad y disaster recovery (RPO/RTO)",
          "Infraestructura 100% española (soberanía de datos)",
          "APIs REST estándar con versionado y documentación OpenAPI",
          "Diseño para escalabilidad horizontal sin degradación"
        ],
        duracion: "3-6 semanas",
        palabrasClave: ["arquitectura", "integración", "seguridad", "soberanía", "infraestructura"]
      },
      {
        id: "cdv-3",
        nombre: "Automatización de Procesos con IA",
        descripcion: "Implementación de sistemas de automatización cognitiva usando modelos open-weights",
        detalles: [
          "Selección de modelo de IA apropiado (Llama, Mistral) mediante benchmarking",
          "Inferencia local de modelos en infraestructura propia (eliminando APIs propietarias)",
          "Integración en flujos operativos existentes (RAG + fine-tuning)",
          "Automatización de tareas repetitivas (pre-cualificación de leads, análisis de documentos, soporte tier-1)",
          "Supervisión humana de excepciones y casos complejos",
          "Medición de ROI y optimización continua basada en datos reales"
        ],
        duracion: "6-12 semanas",
        palabrasClave: ["IA", "automatización", "inteligencia artificial", "Llama", "Mistral", "modelos"]
      },
      {
        id: "cdv-4",
        nombre: "Compliance y Gobernanza (GDPR, AI Act)",
        descripcion: "Asegurar que sistemas cumplen regulación europea exhaustiva sobre protección de datos y uso de IA",
        detalles: [
          "Evaluación de cumplimiento GDPR (Data Protection Impact Assessments)",
          "Documentación obligatoria para sistemas de IA de alto riesgo bajo AI Act",
          "Auditoría de sesgos en modelos de IA (fairness analysis)",
          "Contratos de Procesamiento de Datos (DPA) con cláusulas de soberanía",
          "Procedimientos para ejercicio de derechos ARCO-PO (acceso, rectificación, cancelación)",
          "Certificación legal por firma especializada en tech regulation"
        ],
        duracion: "2-4 semanas",
        palabrasClave: ["compliance", "GDPR", "AI Act", "regulación", "legal"]
      },
      {
        id: "cdv-5",
        nombre: "Implementación y Despliegue",
        descripcion: "Rol ejecutivo de transformación digital garantizando adopción y operación sostenible",
        detalles: [
          "Roadmap de implementación gradual (PoC → Piloto → Expansión → Rollout)",
          "Gestión del cambio organizacional (comunicación, entrenamiento, champions)",
          "Soporte multi-nivel (Tier-1/2/3) post-lanzamiento",
          "Process mining para optimización continua basada en datos reales",
          "Escalamiento de infraestructura cuando volumen crece",
          "Operación 24/7 con SLAs definidos (mayor que 99.9% uptime)"
        ],
        duracion: "3-6 meses",
        palabrasClave: ["implementación", "despliegue", "soporte", "cambio", "operación"]
      }
    ]
  },

  pricing: {
    titulo: "Pricing / Modelo Comercial",
    descripcion: "Estructura de precios flexible basada en valor entregado",
    items: [
      {
        id: "precio-1",
        nombre: "Consultoría y Diagnóstico",
        descripcion: "Servicios de análisis y diseño",
        precio: "€150-200 por hora",
        modelo: "Por horas dedicadas",
        aplicable: [
          "Auditoría de procesos (4-8 semanas típicas)",
          "Diseño de arquitectura técnica",
          "Evaluaciones de compliance",
          "Optimización continua post-lanzamiento"
        ],
        palabrasClave: ["precio", "consultoría", "costo", "hora", "tarifa"]
      },
      {
        id: "precio-2",
        nombre: "Desarrollo e Implementación",
        descripcion: "Construcción de sistemas automatizados",
        precio: "€100K-500K por proyecto",
        modelo: "Por proyecto completo (PoC + Piloto + Rollout)",
        rangos: [
          "Automatización simple (1 proceso, <50 usuarios): €100K-150K",
          "Automatización mediana (2-3 procesos, 50-200 usuarios): €200K-350K",
          "Automatización compleja (4+ procesos, >200 usuarios, IA): €400K-500K+"
        ],
        palabrasClave: ["precio", "desarrollo", "implementación", "proyecto", "costo"]
      },
      {
        id: "precio-3",
        nombre: "Soporte y Operación Continuos",
        descripcion: "Servicios de operación post-lanzamiento",
        precio: "€5K-15K mensuales",
        modelo: "Por mes (tier-based según volumen)",
        niveles: [
          "Startup (soporte Tier-1 básico, <100 usuarios): €5K/mes",
          "SME (soporte Tier-1/2 completo, 100-500 usuarios): €8K-10K/mes",
          "Enterprise (soporte 24/7 Tier-1/2/3, >500 usuarios): €12K-15K/mes"
        ],
        incluye: ["Mantenimiento de sistemas", "Monitoreo 24/7", "SLA de uptime", "Mejoras incrementales", "Escalamiento de capacidad"],
        palabrasClave: ["precio", "soporte", "operación", "mensual", "suscripción"]
      },
      {
        id: "precio-4",
        nombre: "Modelos Alternativos",
        descripcion: "Opciones de contratación flexibles",
        modelo: [
          "Capital expenditure (CapEx): Cliente compra infraestructura propia, CDV fornece software/servicios",
          "Operational expenditure (OpEx): CDV proporciona infraestructura + software + servicios (modelo SaaS)",
          "Revenue sharing: Para clientes con presupuesto limitado, CDV invierte en cambio de % del ROI generado"
        ],
        palabrasClave: ["precio", "modelo", "capex", "opex", "alternativo"]
      }
    ]
  },

  procesoVentas: {
    titulo: "Proceso de Ventas",
    descripcion: "Cómo CDV Consulting trabaja con Partners y clientes finales",
    items: [
      {
        id: "venta-1",
        nombre: "Fase 0: Calificación de Oportunidad",
        descripcion: "Evaluación inicial para determinar si cliente es fit para servicios de CDV",
        pasos: [
          "Conversación inicial (30 min): Partner o cliente explican desafío actual",
          "Identificación preliminar: ¿Es problema de proceso? ¿Requiere IA? ¿Está en sector regulado?",
          "Evaluación de madurez: ¿Cliente tiene capacidad organizacional para transformación?",
          "Estimación áspera de escala y presupuesto indicativo",
          "Decisión: Go (avanzar a PoC) o No Go (remitir a competitor o postpone)"
        ],
        duracion: "1-2 semanas",
        palabrasClave: ["venta", "calificación", "oportunidad", "fase 0", "evaluación"]
      },
      {
        id: "venta-2",
        nombre: "Fase 1: Proof of Concept (PoC)",
        descripcion: "Proyecto piloto corto para validar viabilidad y construir confianza",
        pasos: [
          "Acuerdo de PoC (2-4 semanas, presupuesto limitado €10K-25K)",
          "Definición clara de scope (1 problema específico, métricas de éxito objetivas)",
          "Desarrollo de prototipo que demuestra viabilidad técnica",
          "Medición de resultados (¿se alcanzaron métricas? ¿qué aprendimos?)",
          "Decisión de proceder con Fase 2 o terminar"
        ],
        duracion: "2-4 semanas",
        palabrasClave: ["venta", "poc", "proof of concept", "prototipo", "piloto"]
      },
      {
        id: "venta-3",
        nombre: "Fase 2: Diagnóstico Completo",
        descripcion: "Análisis profundo que genera business case con ROI medible",
        pasos: [
          "Contrato de diagnóstico (4-8 semanas, presupuesto €30K-60K)",
          "Mapeo exhaustivo de procesos actuales (entrevistas, data mining, observación)",
          "Identificación de ineficiencias cuantificadas en euros",
          "Diseño de solución optimizada con arquitectura detallada",
          "Business case con ROI proyectado, timeline, y requisitos de inversión",
          "Presentación ejecutiva con recomendaciones (go/no-go para implementación)"
        ],
        duracion: "4-8 semanas",
        palabrasClave: ["venta", "diagnóstico", "business case", "roi", "análisis"]
      },
      {
        id: "venta-4",
        nombre: "Fase 3: Implementación (Opcional)",
        descripcion: "Ejecución del proyecto basado en diagnóstico si cliente aprueba",
        pasos: [
          "Contrato de implementación (presupuesto según scope: €100K-500K+)",
          "Roadmap de phased rollout: PoC → Piloto → Expansión → Rollout completo",
          "Builds, testing, training, soporte intensivo durante go-live",
          "Transición a operación continua con soporte Tier-1/2/3",
          "Métricas post-implementación comparadas contra baseline"
        ],
        duracion: "3-6 meses (típicamente)",
        palabrasClave: ["venta", "implementación", "ejecución", "rollout", "proyecto"]
      },
      {
        id: "venta-5",
        nombre: "Fase 4: Soporte Post-Lanzamiento (Indefinido)",
        descripcion: "Operación sostenible del sistema con mejora continua",
        pasos: [
          "Contrato de soporte mensual (€5K-15K según escala)",
          "Operación 24/7 (monitoreo, alertas, respuesta a incidentes)",
          "SLAs definidos (Tier-1 <1h, Tier-2 <4h, Tier-3 <1 día)",
          "Process mining para identificar mejoras incrementales",
          "Releases de software (típicamente bisemanales con 5-10 cambios)",
          "Escalamiento de capacidad cuando volumen crece"
        ],
        duracion: "Indefinido (nuevo estado permanente)",
        palabrasClave: ["venta", "soporte", "operación", "mantenimiento", "suscripción"]
      }
    ]
  },

  faq: {
    titulo: "FAQ / Incidencias",
    descripcion: "Preguntas frecuentes y resolución de problemas",
    preguntas: [
      {
        id: "faq-1",
        pregunta: "¿CDV solo implementa soluciones o también hace diagnóstico?",
        respuesta: "CDV ofrece ambos. El diagnóstico es fase crítica (4-8 semanas) que genera business case con ROI medible antes de comprometerse a implementación. Muchos clientes valoran solo el diagnóstico porque les permite tomar decisiones informadas incluso si no contratan a CDV para implementación.",
        categoria: "Servicios",
        palabrasClave: ["diagnóstico", "servicios", "qué ofrece", "implementación"]
      },
      {
        id: "faq-2",
        pregunta: "¿Qué significa 'infraestructura 100% española'?",
        respuesta: "Los datacenters están ubicados físicamente en España (Madrid y Barcelona), la empresa operadora es española, y no hay terceros internacionales involucrados en procesamiento de datos. Esto elimina exposición al CLOUD Act estadounidense que permite al gobierno USA requerir datos incluso si están en territorio europeo. Garantía contractual: datos nunca salen de territorio europeo excepto bajo orden judicial local.",
        categoria: "Soberanía",
        palabrasClave: ["infraestructura", "soberanía", "España", "CLOUD Act", "datos"]
      },
      {
        id: "faq-3",
        pregunta: "¿Qué modelos de IA usa CDV?",
        respuesta: "Exclusivamente modelos open-weights europeos o sin restricciones: Llama 3.1 (Meta, open-source), Mistral (empresa francesa, open-source), y ocasionalmente GPT-4 via API para benchmarking comparativo. Nunca dependemos de APIs propietarias for primary inference. Los models se ejecutan localmente en infraestructura propia eliminando vendor lock-in.",
        categoria: "IA",
        palabrasClave: ["IA", "modelos", "Llama", "Mistral", "inteligencia artificial"]
      },
      {
        id: "faq-4",
        pregunta: "¿Cuál es el plazo típico para ver resultados?",
        respuesta: "Diagnóstico completo: 4-8 semanas con business case cuantificado. Proof of Concept: 2-4 semanas demostrando viabilidad. Implementación completa: 3-6 meses en 4 fases (PoC → Piloto → Expansión → Rollout). Clientes ven wins de corto plazo (30-40% mejora en métricas en 3 meses) durante piloto, con optimizaciones continuadas los 12+ meses posteriores.",
        categoria: "Timelines",
        palabrasClave: ["plazo", "tiempo", "duración", "cuánto tarda", "resultados"]
      },
      {
        id: "faq-5",
        pregunta: "¿Cuánto cuesta una transformación digital?",
        respuesta: "Varía significativamente según escala. Diagnóstico: €30K-60K. Proyecto pequeño: €100K-150K. Proyecto mediano: €200K-350K. Proyecto grande: €400K-500K+. Soporte post-lanzamiento: €5K-15K mensuales. El ROI típicamente es 200-400% en primer año. Partners pueden financiar a través de CapEx o OpEx según estructura fiscal.",
        categoria: "Pricing",
        palabrasClave: ["precio", "costo", "presupuesto", "inversión", "cuánto"]
      },
      {
        id: "faq-6",
        pregunta: "¿CDV reemplaza personal o aumenta productividad?",
        respuesta: "Aumenta productividad. Automatización elimina tareas administrativas repetitivas (copiar datos, búsqueda de información, copy-paste) liberando time para actividades de alto valor (ventas consultiva, atención a clientes complejos, estrategia). En algunos casos se pueden reducir headcount pero típicamente se reasigna personal en lugar de despedir. Comunicación clara sobre este punto es crítica durante gestión del cambio.",
        categoria: "Impacto",
        palabrasClave: ["empleados", "despidos", "personal", "reemplazo", "productividad"]
      },
      {
        id: "faq-7",
        pregunta: "¿Qué pasa si quiero cambiar de proveedor después?",
        respuesta: "Portabilidad garantizada contractualmente. Todos los datos se exportan en formatos estándar (SQL, JSON, CSV) dentro de 30 días. CDV asiste en migración sin fees de salida (máximo 40 horas a tarifa estándar). Arquitectura usa estándares abiertos (REST, PostgreSQL, OpenAPI) permitiendo replicar solución en plataforma alternativa. No hay vendor lock-in.",
        categoria: "Portabilidad",
        palabrasClave: ["cambiar", "migrar", "portabilidad", "lock-in", "salida"]
      },
      {
        id: "faq-8",
        pregunta: "¿Cuál es el soporte post-implementación?",
        respuesta: "Soporte multi-nivel 24/7. Tier-1 (helpdesk): respuesta <1 hora, resuelve 70-80% de incidentes. Tier-2 (tech support): análisis profundo, acceso a logs, diagnosis. Tier-3 (engineering): cambios de código, nuevas funcionalidades. SLAs por severidad (crítico: 1h, alto: 4h, medio: 1 día). Knowledge base se actualiza continuamente. Releases incrementales bisémanales con mejoras basadas en datos de uso real.",
        categoria: "Soporte",
        palabrasClave: ["soporte", "help", "incidentes", "problemas", "asistencia"]
      },
      {
        id: "faq-9",
        pregunta: "¿Cómo garantiza CDV compliance GDPR y AI Act?",
        respuesta: "Compliance built-in from day one. GDPR: DPA certificados, procedimientos ARCO-PO documentados, encryption de datos en reposo/tránsito. AI Act: documentación obligatoria pre-configurada para sistemas de alto riesgo, auditoría de sesgos, human oversight, logging de decisiones. Todo validado por firma legal especializada en tech regulation. No es checkbox final sino parte de arquitectura.",
        categoria: "Legal",
        palabrasClave: ["compliance", "GDPR", "AI Act", "legal", "regulación"]
      },
      {
        id: "faq-10",
        pregunta: "¿Qué sectores son 'best fit' para CDV?",
        respuesta: "Mejor resultado en sectores donde (a) datos sensibles son requisito diferenciador (legal, healthcare), (b) procesos repetitivos requieren mejora continua (sales, support), (c) regulación es factor competitivo (finanzas, salud pública). Menos fit: mercados commoditizado con margen ultra-bajo, organizaciones resistentes al cambio, clientes que quieren soluciones baratas versus resultado de calidad.",
        categoria: "Sectores",
        palabrasClave: ["sectores", "industrias", "vertical", "mejor", "aplicable"]
      },
      {
        id: "faq-11",
        pregunta: "¿Cómo difiere CDV de consultoras tradicionales o cloud providers?",
        respuesta: "1) Profundidad de diagnóstico: analizamos procesos antes de vender tech. 2) Soberanía: infraestructura propia en España eliminando CLOUD Act. 3) IA open-source: no dependemos de APIs propietarias costosas de OpenAI/Google. 4) Orientado a resultados: business case cuantificado, ROI medible, no solo 'digitalizar por digitalizar'. 5) Compliance integral: GDPR/AI Act desde diseño, no retrofit.",
        categoria: "Diferenciador",
        palabrasClave: ["diferencia", "vs", "competencia", "ventaja", "único"]
      },
      {
        id: "faq-12",
        pregunta: "¿Qué síntomas indican que necesito transformación digital?",
        respuesta: "Lead time extremadamente largo (48h para responder), manual work consuming >50% de tiempo (copiar datos, buscar información), errores requiriendo reproceso frecuente, escalabilidad imposible (no puede manejar 2x volumen sin 2x personal), cumplimiento regulatorio tedioso, vendor lock-in imposibilitando cambios. Si reconocen estos síntomas, conversación con CDV típicamente revela €50K-200K+ anuales en ineficiencias cuantificables.",
        categoria: "Diagnóstico",
        palabrasClave: ["síntomas", "necesita", "signals", "problemas", "indicadores"]
      }
    ]
  }
}
