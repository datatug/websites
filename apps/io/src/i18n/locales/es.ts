import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "La aplicación de línea de comandos de DataTug: TUI para personas, CLI para pipelines y agentes de IA.",
  "eyebrow": "Apps / CLI",
  "headline": "Un binario. Dos modos.",
  "lede": "datatug se distribuye como un único binario con una TUI a pantalla completa para personas y comandos CLI de un solo uso para pipelines de shell y agentes de IA.",
  "tuiTitle": "Modo 1 — TUI (interactivo)",
  "tui": "Interfaz de texto a pantalla completa para personas. Selector de proyectos, árbol de esquemas, editor de consultas, panel de resultados, historial. Ideal para exploración ad-hoc en una estación de trabajo de desarrollador.",
  "tty": "Requiere una TTY. Terminales compatibles: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Modo 2 — CLI con parámetros (stdin / stdout)",
  "cli": "Comandos de un solo uso. Lee parámetros de flags y (cuando corresponde) de stdin. Escribe resultados en stdout y diagnósticos en stderr; comandos como `query run` eligen el formato con `--format` (grid por defecto, o json, jsonl, csv, yaml), y `compare` tiene `--json`. Pensado para pipelines de shell, jobs de CI, Makefiles y agentes de IA.",
  "query": "Ejecuta una consulta contra una URL de base de datos o una consulta guardada de un proyecto, como JSON, CSV o grid.",
  "snapshot": "Crea, lista y restaura snapshots de proyectos / bases de datos.",
  "diff": "Compara dos copias de una base de datos: cambios de esquema, luego cada fila.",
  "schema": "Imprime los esquemas, tablas y columnas de un proyecto escaneado como texto o JSON.",
  "reference": "Cada comando y flag: `datatug -h` y `datatug <command> -h`, y la referencia de CLI en la documentación."
};

export const aiCopy = {
  "title": "IA",
  "description": "DataTug para agentes de IA y asistentes de programación con IA: ejecución determinista bajo intención inteligente.",
  "eyebrow": "IA",
  "headline": "Deja que la IA trabaje con tus datos, de forma segura.",
  "lede": "La IA decide la intención; DataTug ejecuta de forma determinista. Diseñado tanto para agentes autónomos como para asistentes de programación con IA, con contratos estables en los que el modelo puede confiar.",
  "whyTitle": "¿Por qué una superficie de IA, específicamente?",
  "why": "Los LLM son excelentes eligiendo qué debería ocurrir. No son fiables produciendo SQL de forma libre que se ejecute de manera segura contra datos de producción. DataTug cierra esa brecha con una capa de comandos estructurados que el modelo invoca en su lugar.",
  "waysTitle": "Tres formas de trabajar con DataTug e IA",
  "waysAria": "Tres formas de trabajar con DataTug e IA",
  "statusesLabel": "Estado de las funcionalidades",
  "ways": [
    {
      "title": "En tu navegador",
      "text": "Explora proyectos, inspecciona datos, crea consultas y chatea con IA en la aplicación alojada DataTug. El chat del navegador puede usar tu propia clave de proveedor o IA gestionada, según la ruta configurada.",
      "first": "Open DataTug.app",
      "label": "Comienza con"
    },
    {
      "title": "En tu terminal",
      "text": "Usa la TUI interactiva, chatea sobre tus datos en lenguaje natural o ejecuta comandos repetibles en scripts y pipelines. Las rutas de chat del navegador y la terminal pueden transferir una sesión entre superficies.",
      "first": "datatug chat",
      "label": "Comienza con"
    },
    {
      "title": "Integrado en tu agente de IA",
      "text": "Las habilidades de Claude Code admiten la configuración de proyectos, el descubrimiento, los escaneos de esquema y la validación. El servidor MCP local expone el descubrimiento de proyectos, los esquemas y las consultas SQL guardadas. Explora los resultados guardados de SQLite como tablas y registros, ordena y pagina filas, y vuelve a ejecutar consultas con parámetros en la vista previa para desarrolladores del explorador de MCP Apps. Probado con el host de referencia para colaboradores; consulta la guía de MCP para conocer el alcance admitido.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Comienza con"
    }
  ],
  "openApp": "Abrir DataTug.app ↗",
  "terminalGuide": "Leer la guía de la aplicación de terminal →",
  "skillsGuide": "Guía de integración de Claude Code →",
  "mcpGuide": "Guía de configuración de MCP →",
  "seeAi": "Ver las tres formas en acción en DataTug.ai →",
  "installSkills": "Instalar el plugin de habilidades",
  "integrations": "Integraciones",
  "featuresTitle": "Funcionalidades de IA dentro de esas rutas",
  "features": "El chat de DataTug está disponible en el navegador y la terminal. El generador de consultas y el descubrimiento de esquemas pueden ampliarse para incluir uniones sugeridas por IA, explicaciones de tablas y consultas propuestas; estas capacidades están planificadas.",
  "plannedLabel": "Estado de funcionalidad de IA planificada",
  "sessionHandoff": "Transferir una sesión de chat de IA entre el navegador y la terminal",
  "compareTitle": "vs asistentes SQL y herramientas de chat de IA para bases de datos",
  "comparisons": [
    "Sin ejecución de SQL de forma libre. Comandos estructurados con parámetros tipados.",
    "Determinista: misma llamada, mismo resultado. Sin temperatura del modelo en la ruta de ejecución.",
    "Seguro por construcción: instantáneas, ejecuciones en seco y diferencias entre bases de datos como primitivas.",
    "Observable: salida analizable por máquina, códigos de salida estables, errores explícitos."
  ],
  "compare": "Comparación completa →"
};

export const platformHomeCopy = {
  "title": "Plataforma DataTug",
  "description": "Una plataforma abierta para explorar y comprender datos en un navegador, desde una terminal o con un agente de IA.",
  "brand": "LA PLATAFORMA DATATUG",
  "lighthouseAlt": "Un faro brillando sobre el puerto",
  "headline": "Una plataforma.",
  "headlineAccent": "Más de tus datos.",
  "lede": "Explora, conecta y automatiza datos con herramientas abiertas que funcionan como tú. Lleva una pregunta a un navegador, una terminal o un agente de IA y mantén el contexto útil cerca.",
  "choose": "Elige tu forma de entrar",
  "docs": "Leer la documentación",
  "proof": [
    "Formatos abiertos",
    "Flujos de trabajo locales y alojados",
    "Hecho para personas e IA"
  ],
  "heroAlt": "Ilustración de remolcadores trabajando juntos para guiar barcos por un puerto a la hora azul",
  "heroCaption": "El puerto de DataTug · Ilustración",
  "jumpLabel": "Explora la plataforma",
  "jump": [
    "Tres formas de entrar",
    "Formatos abiertos",
    "Construido sobre DataTug",
    "Ecosistema"
  ],
  "waysKicker": "TRES FORMAS DE ENTRAR A TUS DATOS",
  "waysTitle": "Una plataforma. Elige tu espacio de trabajo.",
  "waysLede": "El chat de IA es parte tanto del espacio de trabajo del navegador como de la aplicación de terminal. Las habilidades del agente, MCP y las vistas dentro del chat son capacidades dentro de la ruta del agente de IA, con su estado mostrado para cada una.",
  "showcase": {
    "kicker": "EXPLORA EL ESPACIO DE TRABAJO DEL NAVEGADOR",
    "title": "Un panel que puedes terminar tú mismo.",
    "body": "Comienza con un panel completo de Northwind o sigue una ruta guiada que añade sus tarjetas una por una. Ambas rutas conducen al mismo tablero guardado; los cambios del tutorial permanecen en la sesión de tu navegador.",
    "link": "Explorar la muestra del panel",
    "pending": "En preparación"
  },
  "preview": {
    "browserCaption": "Vista previa de la interfaz del navegador",
    "terminalCaption": "Vista previa de la interfaz de terminal",
    "agentCaption": "Vista previa de la interfaz del agente",
    "browser": "Vista previa del espacio de trabajo del navegador",
    "terminal": "Vista previa del espacio de trabajo de terminal",
    "agent": "Vista previa de la herramienta del agente de IA",
    "workspace": "Espacio de trabajo",
    "source": "Chinook · SQLite",
    "tables": "Tablas",
    "customer": "Cliente",
    "invoice": "Factura",
    "queryName": "Gasto total por país",
    "question": "¿Qué países tienen el mayor gasto total?",
    "run": "Ejecutar",
    "results": "Resultados",
    "country": "País",
    "invoices": "Facturas",
    "totalSpend": "Total",
    "aiChat": "Chat de IA",
    "assistant": "DataTug",
    "answer": "Aquí están los países con el mayor gasto total.",
    "command": "datatug",
    "agentTitle": "Agente de programación",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Resultado ilustrativo",
    "toolSummary": "Chinook · Totales de facturas · 3 países",
    "askFollowUp": "Haz una pregunta de seguimiento…",
    "countries": [
      "EE. UU.",
      "Canadá",
      "Francia"
    ],
    "invoicesList": [
      "91",
      "56",
      "35"
    ],
    "totals": [
      "$523.06",
      "$303.96",
      "$195.10"
    ]
  },
  "interfaces": [
    {
      "title": "En tu navegador",
      "eyebrow": "DataTug.app",
      "alt": "Ilustración de exploración de un esquema de datos conectado",
      "body": "Explora proyectos, inspecciona esquemas, usa el constructor visual de consultas para arrastrar y unir relaciones, visualiza gráficos interactivos, colabora con un equipo y chatea con IA. Elige la aplicación alojada o explora opciones autoalojadas.",
      "links": [
        "Abrir DataTug.app ↗",
        "Formas de usar DataTug"
      ]
    },
    {
      "title": "En tu terminal",
      "eyebrow": "Interfaz de terminal y CLI",
      "alt": "Ilustración de un flujo de trabajo de consulta y terminal",
      "body": "Usa el binario independiente de Go para una TUI manejada por teclado, chat de IA, consultas TugQL, exploración y validación de esquemas, o comandos programables y dbcopy en flujos de trabajo repetibles.",
      "links": [
        "Guía de la aplicación de terminal →",
        "Referencia de CLI →"
      ]
    },
    {
      "title": "Integrado en tu agente de IA",
      "eyebrow": "Habilidades, MCP y explorador de resultados",
      "alt": "Ilustración de integraciones de agentes de IA",
      "body": "Usa las habilidades de Claude Code para configuración, descubrimiento, escaneo de esquemas y validación. Conecta el servidor MCP local para proyectos, esquemas y consultas SQL guardadas. El explorador de MCP Apps en vista previa para desarrolladores añade vistas de tablas y registros, ordenación, paginación y reejecución con parámetros para consultas SQLite guardadas. Probado con el host de referencia para colaboradores; consulta la guía de configuración para el alcance soportado.",
      "links": [
        "Explorar habilidades en DataTug.ai ↗",
        "Guía de integración con Claude Code →",
        "Guía de configuración de MCP →",
        "Referencia de la API del agente →"
      ]
    }
  ],
  "statusesLabel": "Estado de las capacidades",
  "foundationKicker": "UNA BASE COMPARTIDA",
  "foundationTitle": "Desde la fuente hasta el contexto compartido.",
  "foundationLede": "DataTug integra el trabajo con datos en un proyecto al que personas y herramientas pueden volver. Cada capa se conecta con la siguiente; la compatibilidad exacta de fuentes y funciones depende de la ruta actual del producto.",
  "foundationLink": "Descubre cómo encaja la plataforma",
  "layers": [
    {
      "title": "Tus fuentes de datos",
      "text": "Bases de datos, APIs, archivos y servicios en la nube. El conjunto compatible depende del driver y del flujo de trabajo."
    },
    {
      "title": "Contexto de proyecto reutilizable",
      "text": "Los proyectos, esquemas, consultas TugQL y el significado del dominio dan a las personas y herramientas un lugar compartido donde trabajar."
    },
    {
      "title": "Tres formas de trabajar",
      "text": "Usa el espacio de trabajo del navegador, la interfaz de terminal y la CLI, o integra DataTug en un agente de IA."
    }
  ],
  "formatsKicker": "FORMATOS ABIERTOS",
  "formatsTitle": "Mantén comprensible tu trabajo con datos.",
  "formatsIntro": "Tus definiciones de datos, consultas y metadatos semánticos te pertenecen. DataTug utiliza formatos legibles por humanos y versionados con Git que los equipos pueden inspeccionar, revisar y reutilizar.",
  "formats": [
    {
      "title": "Proyectos nativos de Git",
      "code": ".datatug/",
      "body": "Las definiciones de proyecto, entornos y consultas guardadas pueden mantenerse como JSON o YAML legibles en tu repositorio Git. Crea ramas, revisa cambios en pull requests e inspecciona su historial con herramientas conocidas.",
      "link": "Más sobre proyectos nativos de Git"
    },
    {
      "title": "Lenguaje de consultas TugQL",
      "code": "Tug Query Language · anteriormente DTQL",
      "body": "Un lenguaje portátil de definición de consultas para trabajar con fuentes SQL, NoSQL y de archivos. Admite parámetros, políticas de acceso y composición de consultas; la compatibilidad de fuentes y las rutas de ejecución varían según la versión.",
      "link": "Más sobre el lenguaje de consultas TugQL"
    },
    {
      "title": "Registro MeaningGraph",
      "code": "Estructura, significado o ambos",
      "body": "MeaningGraph es un registro abierto para modelos de datos y definiciones semánticas. Publica un DataModel, un significado o ambos. ModelSpec sigue siendo el formato de modelo lógico compatible; los vínculos semánticos son opcionales. La integración con DataTug está prevista.",
      "link": "Explora el registro MeaningGraph"
    }
  ],
  "incident": {
    "kicker": "UN PRODUCTO DE LA PLATAFORMA DATATUG",
    "title": "Los incidentes revelan la verdad. Incidentius la preserva.",
    "body": "Incidentius es un próximo producto de la plataforma DataTug, concebido como un lugar para preservar un incidente, sus evidencias y su resolución, de modo que el conocimiento operativo ganado con esfuerzo pueda informar lo que viene. Se basará en la base de investigación de DataTug.app para ayudar a los ingenieros a preservar el contexto mientras se desarrollan los incidentes.",
    "alt": "Ilustración de un cuaderno de bitácora abierto para registrar lo que enseña un incidente",
    "caption": "Aprendizaje de incidentes · ilustración",
    "statusTitle": "Situación de Incidentius",
    "status": [
      "Página de inicio de Incidentius",
      "Espacio de trabajo de incidentes",
      "Integración con el motor DataTug"
    ],
    "state": [
      "Disponible",
      "En desarrollo",
      "Planificado"
    ],
    "explore": "Explorar Incidentius",
    "docs": "Explorar la documentación de DataTug"
  },
  "ecosystemKicker": "EL ECOSISTEMA DATATUG",
  "ecosystemTitle": "Proyectos conectados, roles distintos.",
  "ecosystemIntro": "Estos proyectos forman un ecosistema más amplio alrededor de DataTug. Cada uno tiene su propio alcance, versión y nivel de integración.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "Ecosistema DataTug",
      "role": "Una base de datos versionada que almacena datos estructurados en archivos de texto bajo Git, diseñada para admitir proyectos DataTug respaldados por Git y flujos de trabajo de pull request o CI.",
      "link": "Visitar inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "Ecosistema DataTug",
      "role": "Una capa de abstracción de base de datos para Go. DataTug usa DALgo para trabajar con bases de datos heterogéneas mediante una interfaz compartida; el comportamiento de acceso depende de la fuente y la política configuradas.",
      "link": "Visitar DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "Ecosistema DataTug",
      "role": "Una metodología de especificación y linting usada en el ecosistema de ingeniería más amplio para hacer trazables los requisitos y la implementación.",
      "link": "Visitar SpecScore"
    }
  ],
  "ecosystemAlt": "Ilustración de rutas de datos conectadas a través de un puerto",
  "ecosystemCaption": "Rutas de datos conectadas · Ilustración",
  "dependencies": "Ver la lista de dependencias de código abierto",
  "wider": "También en el ecosistema más amplio: MeaningGraph (incluido el formato ModelSpec), OpenVaultDB, UIBubbles e Incidentius.",
  "ctaKicker": "EMPIEZA DONDE ESTÁS",
  "ctaTitle": "Trae una pregunta de datos.",
  "ctaLede": "Instala la CLI, explora la documentación o abre el espacio de trabajo del navegador. Elige un camino y consulta el estado actual de las capacidades a medida que avanzas.",
  "openApp": "Abrir DataTug.app",
  "exploreDocs": "Explorar la documentación",
  "cliOptions": "Opciones de instalación de la CLI",
  "quickInstall": "INSTALACIÓN RÁPIDA · macOS y Linux",
  "copy": "Copiar",
  "copyLabel": "Copiar el comando de instalación de la CLI para macOS y Linux",
  "windows": "Windows PowerShell:",
  "copied": "Copiado",
  "copyFeedback": "Comando de instalación copiado.",
  "copyFailed": "Error al copiar",
  "clipboardFailed": "Se bloqueó el acceso al portapapeles. Selecciona y copia el comando de arriba."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Comandos potentes",
  "title": "Cinco comandos que vale la pena conocer",
  "lede": "Estos están en el binario hoy. Cada uno de los siguientes se ejecutó con datos de muestra públicos, y la salida mostrada es lo que imprimió el comando.",
  "more": "Leer la página",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "Compara dos copias de una base de datos: primero los cambios de esquema, luego cada fila, tabla por tabla. Imprime recuentos y los campos exactos que difieren, o lo mismo en JSON."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Copia tablas entre bases de datos, o exporta una base de datos a archivos planos que puedes confirmar en Git. Hoy respaldan, restauran y mueven tablas sin columnas de fecha, y la página enumera qué más saber primero."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Ejecuta una consulta contra una URL de base de datos y obtén las filas como JSON, JSONL, CSV o YAML en stdout. Se aplican las políticas de acceso a menos que las desactives."
    },
    "scanShow": {
      "title": "datatug scan y show",
      "text": "Escanea una base de datos en un proyecto DataTug, luego imprime sus esquemas, tablas y columnas como texto estable o JSON que un agente puede leer."
    },
    "skills": {
      "title": "Habilidades del agente",
      "text": "El plugin de DataTug proporciona habilidades para la CLI a un agente de codificación de IA. Seis funcionan hoy (install, init, projects, scan, validate, serve); datasets, queries y el generador de consultas están en el plugin pero aún no son utilizables. Compare, copy, export, query run y show no tienen habilidad.",
      "link": "Ver las habilidades"
    }
  },
  "queryRunLabel": "Ejemplo: las filas de una tabla como JSON (el campo $key es un id de registro interno que el comando imprime en cada fila)",
  "checked": "Verificado con datatug {version} el {date}."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "Compara dos bases de datos a nivel de esquema y de cada fila con datatug compare: recuentos, los campos exactos que difieren y JSON para agentes. Salida real sobre datos de ejemplo.",
  "eyebrow": "Apps / CLI / compare",
  "headline": "Averigua exactamente qué difiere entre dos bases de datos.",
  "lede": "datatug compare lee el esquema y cada fila de dos copias de una base de datos y te dice qué se añadió, se eliminó o se modificó. Las personas leen el texto. Los agentes y scripts leen el JSON.",
  "problemTitle": "El problema que resuelve",
  "problem": [
    "Restauraste una copia de seguridad, ejecutaste una migración o copiaste datos entre entornos, y necesitas la prueba de que la copia coincide, no un recuento de filas.",
    "Una base de datos de pruebas o de staging se ha desviado de la referencia, y necesitas saber qué tablas y qué campos, no solo que algo es distinto.",
    "Quieres que un agente responda \"¿qué cambió?\" a partir de hechos. La comparación lee cada fila de cada tabla e informa primero de los cambios de esquema, de modo que la respuesta no depende de una muestra."
  ],
  "exampleTitle": "Una ejecución real",
  "exampleIntro": "Dos copias SQLite de la base de datos pública de ejemplo Northwind. La copia de la derecha tiene cuatro diferencias sembradas: dos precios modificados, una categoría añadida, un transportista eliminado y una columna añadida a Regions.",
  "steps": {
    "setup": {
      "label": "1. Haz dos copias y siembra las diferencias",
      "text": "Requiere git, curl, sqlite3 y la CLI de datatug. El proyecto de demostración proporciona el entorno y el nombre de la base de datos que necesita el comando."
    },
    "run": {
      "label": "2. Compáralas",
      "text": "El entorno es dev en ambos lados; --left-source y --right-source vinculan cada lado a una URL de base de datos guardada en una variable de entorno, así que no aparece ninguna cadena de conexión en la línea de comandos.",
      "outputLabel": "Salida, completa"
    }
  },
  "agentsTitle": "Para agentes y scripts",
  "agentsText": "Añade --json y la misma comparación vuelve como un único documento JSON: un resumen, los cambios de esquema y una entrada por tabla con sus recuentos y, con --details, los registros que difieren.",
  "agentSteps": {
    "json": {
      "label": "Pide JSON y lee lo que necesites",
      "outputLabel": "Salida, completa"
    }
  },
  "agentNotes": [
    "El estado de salida es 0 tanto si las bases de datos difieren como si no (comprobado con esta ejecución y con un par idéntico). Para controlar un pipeline, lee summary del JSON y falla tú mismo cuando added, removed o changed no sea cero.",
    "--details solo limita cuántos registros de ejemplo se imprimen o se devuelven (--limit, por defecto 100). Todas las filas se siguen comparando.",
    "Todavía no hay una skill de DataTug para compare, así que un agente de codificación con IA ejecuta el comando en un shell. Una skill es un trabajo futuro."
  ],
  "limitsTitle": "Lo que esta página no afirma",
  "limitsIntro": "El ejemplo es SQLite contra SQLite, y eso es todo lo que se ejecutó en esta página.",
  "limits": [
    "El comando lee dos bases de datos que un proyecto DataTug declara para sus entornos, y vinculas cada lado con --left-source y --right-source. No acepta dos URLs de base de datos sin más.",
    "Las fechas son estrictas. Northwind guarda fechas como 1968-12-08 (Employees.BirthDate), y compare las lee. La muestra Chinook guarda 1962-02-18 00:00:00 en sus columnas DATETIME, y compare se detiene con \"unsupported temporal value string\" en Employee.BirthDate (datatug 0.78.0).",
    "Una comprobación aparte de SQLite contra copias PostgreSQL de las bases de datos de demostración (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) no forma parte de esta página y encontró, como limitaciones actuales: compare rechazó las copias de Chinook, Northwind y AdventureWorks tal como se distribuyen con \"shared columns have incompatible DALgo types\" (date o datetime contra text, DECIMAL_TEXT contra numeric); informó de \"foreign keys differ\" en tablas cuyas claves coinciden (de esa comprobación aparte; comparar copias idénticas de Chinook PostgreSQL contra PostgreSQL no mostró diferencias de clave externa); salió con 0 ante diferencias; y, contra las copias alojadas de PostgreSQL, tardó unos 9 a 20 segundos en las bases de datos pequeñas y unos 65 a 96 segundos en AdventureWorks.",
    "La ayuda también lista fuentes BigQuery, mapeos de tablas y claves para tablas renombradas, y tablas sin clave. Nada de eso se ejecutó para esta página, así que aquí no se promete nada de ello.",
    "Esos tiempos son contra copias alojadas de PostgreSQL, así que son sobre todo tiempo de red, no velocidad de compare (un rechazo tarda unos 0,1 s en local). No se afirma nada sobre velocidad o escala.",
    "Una columna que existe solo en un lado se informa una vez como cambio de esquema y luego también como valor cambiado en cada fila, como muestran las líneas de Regions arriba (null a null)."
  ],
  "startTitle": "Pruébalo",
  "startText": "Instala la CLI y luego ejecuta los comandos anteriores. Para cada flag ejecuta datatug compare -h; la referencia de la CLI tiene la misma lista.",
  "docsLabel": "Referencia de la CLI: datatug compare",
  "back": "Volver a la página de la CLI",
  "skillsNote": "¿Usas un agente de codificación con IA? La página de skills lista lo que cubre el plugin de DataTug.",
  "skillsLink": "Skills",
  "checked": "Ejecutado con datatug {version} el {date}, solo sobre datos de ejemplo públicos.",
  "pathNote": "Las rutas de la salida registrada se muestran como /work, la carpeta en la que se hizo la ejecución. No se editó nada más.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Copiar y exportar bases de datos",
  "description": "Copia tablas entre bases de datos con datatug db copy, exporta una base de datos a archivos compatibles con Git con datatug db export y verifica la copia con datatug compare. Funciona hoy para tablas sin columnas de fecha. Salida real en datos de muestra.",
  "eyebrow": "Aplicaciones / CLI / copia y exportación de bases de datos",
  "headline": "Respalda, restaura y mueve tablas sin columnas de fecha, luego verifica la copia.",
  "lede": "datatug db copy copia tablas de una base de datos a otra. datatug db export escribe una base de datos como archivos de texto plano que puedes guardar en Git. Ejecuta datatug compare después y la verificación no depende de la confianza. Hoy esto es fiable para tablas sin columnas de fecha; los límites se enumeran debajo del ejemplo.",
  "problemTitle": "El problema que resuelven",
  "problem": [
    "Respaldo y restauración: guarda una copia de una base de datos como archivos legibles en Git y cárgala de nuevo en una base de datos cuando la necesites.",
    "Migración o despliegue: mueve tablas de un entorno a otro, todas o una parte seleccionada, sin escribir un script para cada tabla.",
    "Confianza: después de cualquier copia, compara el resultado con la fuente fila por fila en lugar de contar filas."
  ],
  "exampleTitle": "Un viaje de ida y vuelta real",
  "exampleIntro": "Comienza desde la base de datos de muestra pública Northwind, cópiala en un segundo archivo SQLite, expórtala a archivos inGitDB, restaura desde esos archivos en un tercer archivo y compara cada resultado con la fuente.",
  "steps": {
    "setup": {
      "label": "1. Una copia de trabajo de la muestra",
      "text": "Esto elimina las vistas y las cuatro tablas que tienen columnas de fecha o hacen referencia a ellas. Las fechas son el primer límite enumerado abajo."
    },
    "backup": {
      "label": "2. Cópiala a otra base de datos",
      "text": "El archivo SQLite de destino debe existir antes de que se ejecute db copy; un archivo vacío creado por sqlite3 es suficiente.",
      "outputLabel": "Salida"
    },
    "verify": {
      "label": "3. Verifica la copia con compare",
      "text": "Cada fila coincide. Las tres líneas de esquema son reales: la copia no lleva claves foráneas y compare reporta exactamente eso.",
      "outputLabel": "Salida, completa"
    },
    "export": {
      "label": "4. Exporta a archivos que puedas confirmar",
      "text": "Un archivo de registros por tabla, en una carpeta que aún no existe; la carpeta aparece solo después de que se hayan escrito todas las tablas.",
      "outputLabel": "Salida (se omiten las {n} líneas de registro con marca de tiempo que la exportación imprime primero)"
    },
    "restore": {
      "label": "5. Restaura desde esos archivos y compara de nuevo",
      "text": "El archivo restaurado se compara igual que la copia en el paso 3: 267 sin cambios, nada añadido, eliminado o modificado.",
      "outputLabel": "Salida, completa"
    },
    "partial": {
      "label": "6. Copia parte de una base de datos",
      "text": "Elige tablas con --include o --exclude y filas con --where. La primera ejecución tiene éxito.",
      "outputLabel": "Salida"
    },
    "again": {
      "label": "7. Ejecuta la misma copia de nuevo",
      "text": "La tabla de destino ya contiene esas filas, por lo que el comando se niega y sale con código 1 a menos que pases --overwrite=recreate o --overwrite=reload.",
      "outputLabel": "Salida (estado de salida 1)"
    }
  },
  "agentsTitle": "Para agentes y scripts",
  "agentsText": "Ambos comandos aceptan flags simples e imprimen el progreso y los errores en stderr; hoy no tienen --json. Para un veredicto legible por máquina, termina con datatug compare --json y lee su resumen, como se muestra en la página de compare.",
  "agentSteps": {},
  "agentNotes": [
    "Los errores salen con código distinto de cero: 1 en el rechazo anterior, y 4 en los casos de fecha y archivo faltante enumerados bajo los límites; una copia exitosa sale con 0.",
    "--progress imprime una línea por tabla en stderr durante la copia.",
    "Todavía no hay una habilidad de DataTug para db copy o db export."
  ],
  "limitsTitle": "Conoce estos límites primero",
  "limitsIntro": "Verificado con datatug 0.78.0. Estos son hallazgos reales de las ejecuciones en esta página, no suposiciones.",
  "limits": [
    "Solo tablas. Las vistas no se copian y las claves foráneas no se trasladan a la copia (compare las reporta como diferencias de esquema).",
    "Las fechas aún no son seguras. Copiar SQLite a SQLite reescribió texto de fecha como 1968-12-08 como \"1968-12-08 00:00:00 +0000 UTC\" y salió con 0, y luego compare se negó a leer la copia (\"unsupported temporal value string\"). Por eso el ejemplo omite Employees y Orders.",
    "El archivo SQLite de destino debe existir previamente. Si no existe, el error dice \"source file does not exist\" y sugiere ejecutar datatug demo, lo cual no es la solución; crea un archivo vacío, como lo hace el paso 2.",
    "db export verifica las claves foráneas y se detiene, sin escribir nada, cuando falta una tabla a la que apuntan.",
    "El ejemplo mueve datos de SQLite y inGitDB. La ayuda lista objetivos PostgreSQL y BigQuery; ninguno se ejecutó para esta página, por lo que ninguno está prometido.",
    "No se dan cifras de velocidad o tamaño; no se midió ninguna para publicación."
  ],
  "startTitle": "Pruébalo",
  "startText": "Instala la CLI y luego ejecuta los comandos anteriores en una carpeta vacía. Para cada flag ejecuta datatug db copy -h y datatug db export -h.",
  "docsLabel": "Referencia de CLI: datatug db",
  "back": "Volver a la página de CLI",
  "skillsNote": "¿Usas un agente de codificación con IA? La página de skills enumera lo que cubre el plugin de DataTug.",
  "skillsLink": "Skills",
  "checked": "Ejecutado con datatug {version} el {date}, solo en datos de muestra públicos.",
  "pathNote": "Las rutas en la salida registrada se muestran como /work, la carpeta en la que se realizó la ejecución. La única otra edición es la nombrada en el paso 4.",
  "helpHint": "datatug db copy -h"
};
