import type { Dict } from './en.ts';

export const es: Dict = {
  "meta": {
    "title": "DataTug.ai: da a los agentes de IA acceso a los datos. No poder ilimitado.",
    "description": {
      "live": "Da a los agentes de IA acceso a tus datos sin poder ilimitado: DataTug Perimeter se está construyendo para el acceso acotado, los campos sensibles enmascarados y los cambios aprobados. Las respuestas entre fuentes, con su evidencia, funcionan hoy.",
      "preview": "Da a los agentes de IA acceso a tus datos sin poder ilimitado: DataTug Perimeter se está construyendo para el acceso acotado, los campos sensibles enmascarados y los cambios aprobados. Las respuestas entre fuentes funcionan hoy en la CLI."
    },
    "siteDescription": {
      "live": "DataTug.ai: investiga datos conectados con IA, con la evidencia detrás de la respuesta.",
      "preview": "DataTug.ai: investiga datos conectados con IA. Las respuestas entre fuentes funcionan hoy en la CLI."
    },
    "notFoundTitle": "Página no encontrada | DataTug.ai",
    "notFoundHeading": "Esta página no está aquí.",
    "notFoundText": "El enlace puede ser antiguo o la página puede haberse movido. Todo comienza en la página de inicio.",
    "notFoundCta": "Volver a DataTug.ai"
  },
  "og": {
    "lines": [
      "Da a los agentes de IA acceso a los datos.",
      "No poder ilimitado."
    ],
    "sub": "DataTug Perimeter se está desarrollando para ofrecer acceso acotado, campos sensibles enmascarados y cambios que tú apruebas.",
    "alt": "DataTug.ai: un remolcador guiando un buque portacontenedores, con el titular \"Da a los agentes de IA acceso a los datos. No poder ilimitado.\""
  },
  "hero": {
    "title": "Da a los agentes de IA acceso a los datos.",
    "accent": "No poder ilimitado.",
    "sub": "Con DataTug Perimeter, tus agentes tendrán acceso acotado a tus bases de datos, verán los campos sensibles solo enmascarados y cambiarán datos únicamente después de que lo apruebes. Empieza hoy con las habilidades de DataTug y las políticas de acceso en la CLI.",
    "perimeterCta": "Define el perímetro de tus agentes",
    "askLabel": "Pregunta a tus datos con palabras sencillas",
    "lede": {
      "live": "DataTug es un espacio de trabajo donde tú y la IA investigan datos conectados: en la aplicación web, en la terminal o dentro de tu propio agente de programación con las {skills}. Las respuestas entre fuentes, con su evidencia, funcionan hoy. El significado y la memoria compartidos son lo que construimos a continuación.",
      "preview": "DataTug es un espacio de trabajo donde tú y la IA investigan datos conectados: en la aplicación web, en la terminal o dentro de tu propio agente de programación con las {skills}. Las respuestas entre fuentes funcionan hoy en la CLI. El rastro de evidencia, el significado y la memoria compartidos son lo que construimos a continuación."
    },
    "skillsLink": "Habilidades de DataTug AI",
    "proof": {
      "freeCli": "CLI gratuita",
      "freeCliScope": "uso personal y empresarial",
      "version": "CLI {v}"
    },
    "noteAsk": "Pregunta en palabras sencillas",
    "artAlt": "Un remolcador guiando a DATA, un buque portacontenedores no tripulado de centro de datos con lados de rack de servidores visibles entre sus contenedores.",
    "statsLabel": "La demostración real en números",
    "stats": {
      "countries": "{n, plural, one {país} many {países} other {países}}",
      "sources": "{n, plural, one {fuente unida} many {fuentes unidas} other {fuentes unidas}}",
      "tokens": "{n, plural, one {token de IA} many {tokens de IA} other {tokens de IA}}",
      "time": "tiempo de ejecución"
    },
    "timeValue": "{s} s",
    "statsCaption": "De la demostración real: una consulta guardada, sin modelo.",
    "flowLabel": "Un valor, seguido a través de tres fuentes, hasta la respuesta",
    "answerStop": {
      "kind": "Respuesta",
      "value": "{value} por millón"
    },
    "views": {
      "label": "Una respuesta, tres vistas de ella",
      "note": "una respuesta, tres vistas",
      "hint": "Desliza para ver las otras vistas",
      "show": "Mostrar: {name}",
      "chart": {
        "name": "Gráfico",
        "next": "Haz una pregunta de seguimiento"
      },
      "grid": {
        "name": "Cuadrícula de resultados",
        "title": "Resultado: ventas por millón de personas",
        "next": "Ordénalo y fíltralo"
      },
      "trace": {
        "name": "Investigación",
        "title": "Investigación",
        "next": "Inspecciona cualquier paso"
      },
      "steps": {
        "understand": "Determina qué necesita la pregunta",
        "country": "BillingCountry significa un país",
        "sources": "Encuentra datos de población en otro lugar",
        "mapping": "{total, plural, =1 {{n} de {total} nombre de país mapeado} one {{n} de {total} nombre de país mapeado} many {{n} de {total} nombres de países mapeados} other {{n} de {total} nombres de países mapeados}}",
        "join": "Tres fuentes unidas, métrica calculada"
      },
      "real": "Ejecución real"
    }
  },
  "trace": {
    "id": "trace",
    "title": "Cómo DataTug arma una respuesta.",
    "accent": "Abre cualquier paso.",
    "lede": {
      "live": "No es una cadena de pensamiento: es un registro de acciones, decisiones y evidencia. Primero, exactamente lo que hizo la ejecución real. Después, la investigación tal como la muestra DataTug, con los pasos que aún dependen de funcionalidades futuras marcados.",
      "preview": "No es una cadena de pensamiento: es un registro de acciones, decisiones y evidencia. Primero, exactamente lo que hizo la ejecución real. Después, la investigación que DataTug está siendo construido para mostrar."
    },
    "asked": "Preguntaste: \"{q}\". Este prototipo muestra la investigación de la pregunta preparada a continuación. No ejecuta tu pregunta.",
    "real": {
      "title": "Qué hizo la ejecución real",
      "badge": "Ejecución real de demostración",
      "intro": "La CLI de DataTug ejecutó una consulta TugQL guardada. Une tres fuentes y no llama a ningún modelo.",
      "facts": {
        "invoices": "{n, plural, one {factura de Chinook leída} many {facturas de Chinook leídas} other {facturas de Chinook leídas}}",
        "aliases": "{n, plural, one {nombre de país en la tabla de alias} many {nombres de país en la tabla de alias} other {nombres de país en la tabla de alias}}",
        "exact": "{n, plural, one {coincide con el nombre ISO} many {coinciden con el nombre ISO} other {coinciden con el nombre ISO}}",
        "manual": "{n, plural, one {emparejado a mano} many {emparejados a mano} other {emparejados a mano}}",
        "population": "{n, plural, one {registro de población del Banco Mundial en la instantánea} many {registros de población del Banco Mundial en la instantánea} other {registros de población del Banco Mundial en la instantánea}}",
        "rows": "{n, plural, one {fila de resultado, una por país} many {filas de resultado, una por país} other {filas de resultado, una por país}}",
        "tokens": "{n, plural, one {token de IA} many {tokens de IA} other {tokens de IA}}"
      },
      "commandLabel": "Comando",
      "logLabel": "Qué imprimió",
      "reproduce": "Reprodúcelo: {repo}, commit {commit}, CLI de DataTug {version}."
    },
    "target": {
      "title": {
        "live": "Qué muestra la investigación",
        "preview": "Qué mostrará el producto"
      },
      "badge": {
        "live": "Pasos reales y planificados",
        "preview": "Prototipo"
      },
      "intro": {
        "live": "La misma pregunta como una investigación en DataTug.app. Cada paso está marcado: o bien ocurrió en la ejecución real, o depende de una funcionalidad que aún está por venir, mostrada con su estado.",
        "preview": "La misma pregunta como una investigación en DataTug.app. Cada paso está marcado: o bien ocurrió en la ejecución real, o es un comportamiento que estamos construyendo, con su estado."
      },
      "frameTitle": "Investigación: ventas de música en relación con la población",
      "question": "¿Qué países compran más música en relación con su población?",
      "summary": "Pasos: {n}. En la ejecución real: {real}. Comportamiento objetivo: {target}.",
      "realTag": "En la ejecución real",
      "targetTag": "Comportamiento objetivo",
      "expandAll": "Expandir todo",
      "collapseAll": "Contraer todo",
      "openMeaning": "Inspeccionar este valor",
      "openResult": "Ver el resultado",
      "noModel": "Sin modelo",
      "stateAttention": "Requiere conciliación",
      "legendLabel": "De dónde viene el conocimiento",
      "note": {
        "live": "Los pasos marcados como \"En la ejecución real\" ocurrieron. Los pasos marcados como \"Comportamiento objetivo\" dependen de funcionalidades que aún están por venir, y cada uno lleva su estado.",
        "preview": "La vista de traza es un prototipo de cómo DataTug.app presentará una investigación. Aún no está en el producto."
      }
    },
    "facts": {
      "table": "Tabla",
      "measure": "Medida",
      "dimension": "Agrupado por",
      "field": "Campo",
      "meaning": "Significado",
      "values": "Valores distintos",
      "source": "Fuente",
      "dataset": "Conjunto de datos",
      "chinook": "Chinook dice",
      "isoKey": "Clave de país ISO",
      "isoName": "Nombre ISO",
      "mapping": "Datos de referencia",
      "resolved": "Resuelto",
      "exact": "Igual al nombre ISO",
      "manual": "Emparejado a mano",
      "path": "Ruta de unión",
      "mechanism": "Cómo se decide",
      "rows": "Filas",
      "formula": "Fórmula",
      "tokens": "Tokens de IA usados"
    },
    "sources": {
      "worldBank": "Banco Mundial",
      "chinookAndWorldBank": "Chinook + Banco Mundial"
    },
    "mechanisms": {
      "jev": "Propuesto por Jev, un modelo de decisión de TypeSafe AI, y luego verificado contra el esquema",
      "meaninggraph": "Buscado en MeaningGraph",
      "directory": "Encontrado a través de OVDB Directory",
      "compare": "Una diferencia en los datos que leyó la ejecución. La ejecución en sí no comparó nada: la tabla de alias hace de puente entre los nombres",
      "reference": "Buscado en datos de referencia guardados como archivos en el proyecto",
      "tugql": "Una consulta TugQL determinista",
      "arithmetic": "Aritmética dentro de la consulta, sin modelo"
    },
    "steps": {
      "understand": {
        "title": "Determina qué necesita la pregunta.",
        "summary": "Ventas de música agrupadas por país: la tabla Invoice, su Total y su BillingCountry. En la ejecución real, una persona los eligió al escribir la consulta. En el producto, Jev, un modelo de decisión de TypeSafe AI, los propondrá y el esquema los verificará."
      },
      "country": {
        "title": "Reconoce BillingCountry como un país.",
        "summary": "MeaningGraph dirá que este campo significa Geo.Country, para que nadie tenga que adivinarlo a partir del nombre de la columna."
      },
      "sources": {
        "title": "Encuentra datos de población fuera de Chinook.",
        "summary": "Chinook no tiene población. El descubrimiento automático por parte de DataTug a través del OVDB Directory existente está planificado. En la ejecución real, la instantánea del Banco Mundial ya estaba en el proyecto."
      },
      "mismatch": {
        "title": "Las fuentes escriben los países de forma diferente.",
        "summary": "Chinook guarda nombres como \"USA\". Los datos de población usan la clave de país ISO. No se pueden unir tal como están."
      },
      "mapping": {
        "title": "Una tabla de nombres de países hace de puente entre ellos.",
        "summary": "{total, plural, =1 {El nombre de Chinook se asigna} one {Los {total} nombres de Chinook se asignan} many {Los {total} nombres de Chinook se asignan} other {Los {total} nombres de Chinook se asignan}} a un país ISO. Iguales al nombre ISO: {exact}. Emparejados a mano: {manual}."
      },
      "join": {
        "title": "Une las tres fuentes.",
        "summary": "Facturas a alias a población, en una sola consulta TugQL. No interviene ningún modelo.",
        "snippetLabel": "De la consulta guardada (TugQL)"
      },
      "metric": {
        "title": "Calcula las ventas por millón de habitantes.",
        "summary": "Una fila por país, lista para ordenar, filtrar y graficar. Cero tokens de IA."
      }
    }
  },
  "result": {
    "id": "result",
    "title": "La respuesta son datos",
    "accent": "con los que puedes seguir trabajando.",
    "lede": "Ordénalo, fíltralo, redimensiónalo, selecciona una barra para encontrar la fila. La cuadrícula y el gráfico son dos vistas del mismo resultado.",
    "frameTitle": "Resultado: ventas por millón de habitantes",
    "badge": "Ejecución de demostración real",
    "note": "La respuesta son datos reales",
    "columns": {
      "country": "País",
      "sales": "Ventas, USD",
      "population": "Población ({year})",
      "perMillion": "Ventas por millón de habitantes"
    },
    "chart": {
      "title": "Ventas por millón de habitantes",
      "empty": "Ninguna fila coincide con el filtro.",
      "axis": "USD por millón de habitantes",
      "showing": "{total, plural, one {Mostrando la primera {n} de {total} fila en el orden actual} many {Mostrando las primeras {n} de {total} filas en el orden actual} other {Mostrando las primeras {n} de {total} filas en el orden actual}}",
      "selectRow": "Seleccionar {name} en la cuadrícula"
    },
    "follow": {
      "label": "Una pregunta de seguimiento",
      "badge": "Prototipo",
      "question": "¿Qué puedes decir sobre estos datos?",
      "intro": "Tres cosas destacan. Cada una se calcula a partir de las filas a las que apunta.",
      "hint": "Pasa el cursor o selecciona una observación para resaltar sus filas en la cuadrícula y el gráfico.",
      "rows": "Filas: {n}",
      "items": {
        "usa": "Estados Unidos tiene el mayor total (${sales}) pero ocupa el puesto número {rank} de {total} por persona: {pm} por millón.",
        "leaders": "{first} y {second} lideran por persona con {a} y {b}, casi empatados.",
        "small": "{n, plural, one {{n} de los diez primeros tiene} many {{n} de los diez primeros tienen} other {{n} de los diez primeros tienen}} menos de {limit} millones de habitantes. {exception} es la excepción, con {pop} millones."
      }
    },
    "gridLabel": "Ventas y población por país",
    "skipGrid": "Saltar la tabla",
    "afterGrid": "Fin de la tabla",
    "loading": "Cargando la cuadrícula interactiva…",
    "hint": "Prueba a ordenar por Ventas: Estados Unidos compra más que nadie, pero ocupa el puesto número {rank} por persona.",
    "source": "De la ejecución de demostración real: ventas de Chinook combinadas con la población del Banco Mundial (SP.POP.TOTL, {year}). Un resultado registrado, no una consulta en vivo.",
    "rowCount": "{total, plural, one {{n} de {total} país} many {{n} de {total} países} other {{n} de {total} países}}",
    "embedNote": {
      "live": "La cuadrícula usa el tema DataTug AG Grid del kit del sitio. La demostración ejecuta esta consulta entre fuentes en el navegador, y la CLI también la ejecuta.",
      "preview": "La cuadrícula usa el tema DataTug AG Grid del kit del sitio. La CLI ejecuta hoy esta consulta entre fuentes; ejecutar la misma consulta en el navegador está en desarrollo."
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "Tres formas de trabajar con DataTug",
    "accent": "La IA puede ayudar en cada una.",
    "lede": "Usa el espacio de trabajo del navegador, la interfaz de terminal y la CLI, o integra DataTug en un agente de IA. El chat con IA forma parte de las dos primeras; los estados mantienen clara cada integración.",
    "label": "Tres formas",
    "illustrative": "Ilustrativo",
    "concept": "Concepto",
    "startWith": "Empieza con",
    "untilThen": "Mientras tanto",
    "statusLabel": "Estado",
    "browser": {
      "title": "En tu navegador",
      "text": "Explora proyectos, inspecciona esquemas y chatea sobre tus datos en DataTug.app. Usa una clave de modelo que tú proporciones y continúa la misma investigación en la terminal.",
      "surface": "DataTug.app · Chat con IA",
      "session": "Sesión",
      "answer": "Combinó las ventas de Chinook con la población del Banco Mundial.",
      "both": "Continúa esta investigación en la terminal",
      "more": "Abrir DataTug.app"
    },
    "terminal": {
      "title": "En tu terminal",
      "text": "Explora con la aplicación de terminal controlada por teclado, chatea con la IA o ejecuta comandos repetibles en scripts y pipelines.",
      "surface": "Interfaz de terminal",
      "command": "datatug chat",
      "question": "¿Qué países compran más música por persona?",
      "answer": "Combinó las ventas de Chinook con la población del Banco Mundial.",
      "result": "{countries, plural, one {{countries} país} many {{countries} países} other {{countries} países}} · {sources, plural, one {{sources} fuente} many {{sources} fuentes} other {{sources} fuentes}}",
      "more": "Leer la guía de la aplicación de terminal"
    },
    "agent": {
      "title": "Integrado en tu agente de IA",
      "text": "Las habilidades de Claude Code admiten la configuración del proyecto, el descubrimiento, los escaneos de esquema y la validación. Conecta herramientas MCP para esquemas y consultas guardadas. La vista previa para desarrolladores del explorador de MCP Apps añade vistas de tablas y registros, ordenación, paginación y reejecuciones con parámetros para consultas guardadas de SQLite. Probado con el host de referencia para colaboradores; sigue la guía de configuración de MCP para conocer el alcance admitido.",
      "surface": "Tu agente",
      "installed": "Las habilidades para la CLI de datatug están instaladas.",
      "running": "Ejecutando",
      "done": "Listo. El resultado vuelve a la conversación.",
      "more": "Ver las habilidades y cómo instalarlas",
      "commands": "Comandos que un agente puede ejecutar"
    },
    "build": {
      "title": "Un asistente donde tú construyes",
      "text": "Uniones sugeridas, una explicación sencilla de una tabla y una consulta propuesta, dentro del constructor de consultas y del descubrimiento de esquemas. Esto está planificado, aún no está construido; mientras tanto, el chat ya puede proponer uniones según las claves foráneas de tu esquema.",
      "surface": "Constructor de consultas",
      "from": "Desde",
      "join": "Unir",
      "suggested": "Unión sugerida, por clave foránea",
      "add": "Añadir",
      "explainTitle": "Acerca de esta tabla",
      "explain": "Una fila por venta, vinculada a un cliente.",
      "propose": "Proponer una consulta",
      "askPlaceholder": "Pregunta sobre estas tablas"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "Plugin de skills para agentes de código | DataTug.ai",
      "description": "Instala el plugin de skills de DataTug en Claude Code para que tu agente pueda usar la CLI de datatug. Qué hace cada skill y cuáles aún no están listas."
    },
    "back": "Las tres formas de usar DataTug con IA",
    "eyebrow": "Plugin de skills",
    "title": "Dale a tu agente de código",
    "accent": "skills de DataTug.",
    "lede": "El plugin enseña a un agente de código cómo usar la CLI de datatug. Añade el marketplace una vez, instala el plugin y luego pregunta en lenguaje natural.",
    "commandsLink": "Comandos que tu agente puede ejecutar sin un skill",
    "cli": {
      "id": "skills-cli",
      "title": "Primero, la CLI.",
      "accent": "Los skills la ejecutan.",
      "lede": "Cada skill llama a la CLI de datatug, así que debe estar instalada y en tu PATH antes de que los skills puedan hacer algo.",
      "link": "Cómo instalar la CLI",
      "check": "Comprueba que está ahí:"
    },
    "install": {
      "id": "skills-install",
      "title": "Instala el plugin",
      "accent": "en Claude Code.",
      "lede": "Ejecuta estos dos comandos dentro de Claude Code. No hay nada más que configurar.",
      "steps": {
        "marketplace": {
          "title": "Añade el marketplace",
          "text": "Una vez por máquina. Le dice a Claude Code dónde vive el plugin de DataTug."
        },
        "plugin": {
          "title": "Instala el plugin",
          "text": "Los skills de DataTug estarán entonces disponibles en cualquier sesión de Claude Code."
        },
        "verify": {
          "title": "Comprueba que funciona",
          "text": "Pregunta a tu agente:",
          "prompt": "Lista mis proyectos de DataTug.",
          "expect": "Usa el skill projects para listar los proyectos de DataTug registrados en esta máquina. Una lista vacía solo significa que aún no hay ninguno registrado."
        }
      },
      "noCliBefore": "¿Aún no tienes la CLI? Ejecuta",
      "noCliAfter": "en Claude Code. Muestra cómo instalar la CLI para tu sistema y nunca ejecuta el instalador por sí mismo."
    },
    "agents": {
      "id": "skills-agents",
      "title": "Con qué agentes",
      "accent": "funciona.",
      "lede": "Hoy Claude Code y DeepSeek Harness. Los demás aún no están listos.",
      "linkLabel": "Guía de instalación",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "Instálalo con los dos comandos de arriba."
        },
        "harness": { "name": "DeepSeek Harness", "text": "Instala el complemento de DataTug en DeepSeek Harness: una pestaña DataTug en la barra lateral derecha y una herramienta `datatug` para el agente." },
        "codex": {
          "name": "Codex",
          "text": "Figura en el catálogo de Codex del marketplace, pero aún no se ha probado en Codex. El repositorio del plugin tiene un manifiesto para Codex."
        },
        "cursor": {
          "name": "Cursor",
          "text": "Aún no es instalable desde este marketplace. El repositorio del plugin tiene un manifiesto que Cursor puede leer, que no ha sido probado en Cursor."
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "Qué puede hacer tu agente",
      "accent": "con él.",
      "lede": "Un skill por cada parte de la CLI que cubre el plugin. Cada uno indica si funciona hoy: los skills están tan listos como los comandos de la CLI que hay detrás.",
      "label": "Skills en el plugin",
      "dependsOn": "Depende de",
      "items": {
        "install": {
          "text": "Muestra cómo instalar la CLI de datatug cuando falta. Nunca ejecuta el instalador."
        },
        "init": {
          "text": "Crea un nuevo proyecto de DataTug en una carpeta que elijas."
        },
        "projects": {
          "text": "Lista los proyectos de DataTug registrados en esta máquina y registra uno que ya tengas."
        },
        "scan": {
          "text": "Lee la estructura de una base de datos (tablas, columnas, claves) en un proyecto, para que el esquema pueda versionarse."
        },
        "validate": {
          "text": "Comprueba que un proyecto está bien formado, antes de hacer commit o en CI."
        },
        "serve": {
          "text": "Inicia el servidor local de DataTug al que se conecta la aplicación web."
        },
        "datasets": {
          "text": "Lista los datasets de un proyecto, muestra la definición de un dataset e imprime sus filas.",
          "note": "A los comandos de la CLI que hay detrás todavía no se les puede indicar qué proyecto usar, así que se detienen con un error. No confíes en ello."
        },
        "queries": {
          "text": "Lista y ejecuta las consultas guardadas de un proyecto.",
          "note": "`datatug queries` ahora lista las consultas guardadas de un proyecto, pero los pasos del skill para ejecutar una nombran un subcomando que no existe. Las consultas guardadas se ejecutan hoy con `datatug query run`, que ningún skill cubre."
        },
        "builder": {
          "text": "Construye una consulta de solo lectura contigo en conversación, mientras la consulta se muestra en vivo en la aplicación web de DataTug.",
          "note": "Necesita pestañas de constructor de consultas y herramientas de edición interactivas. El servidor MCP local expone descubrimiento de esquemas y consultas SQL guardadas; no implementa este contrato de UI."
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "Lee el código fuente",
      "plugin": "El plugin en GitHub",
      "marketplace": "El marketplace en GitHub"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "Comandos de CLI que tu agente puede ejecutar | DataTug.ai",
      "description": "Compara dos bases de datos, haz copias de seguridad y mueve tablas sin columnas de fecha (hoy), ejecuta una consulta y lee un esquema: comandos de la CLI de DataTug que un agente de IA puede ejecutar hoy, con salida JSON donde existe y una nota honesta sobre cuáles tienen un skill."
    },
    "back": "Las tres formas de usar DataTug con IA",
    "eyebrow": "Comandos de CLI",
    "title": "Comandos que tu agente puede ejecutar",
    "accent": "con o sin un skill.",
    "lede": "Un agente de código de IA puede ejecutar cualquier comando de datatug en un shell. Estos son los que vale la pena conocer: cada uno se ejecutó con datos de muestra públicos y cada uno tiene salida real en datatug.io.",
    "list": {
      "id": "commands-list",
      "title": "Cuatro cosas",
      "accent": "que los agentes piden.",
      "lede": "Qué hace cada comando, cómo lee el resultado un agente y si el plugin tiene un skill para él hoy.",
      "label": "Comandos",
      "skillYes": "Tiene un skill",
      "skillNo": "Aún no hay skill",
      "skillPart": "Scan tiene skill; show no",
      "read": "Lee la página con salida real",
      "items": {
        "compare": {
          "title": "Compara dos bases de datos",
          "text": "Lee el esquema y cada fila de dos copias de una base de datos e informa qué se añadió, eliminó o cambió.",
          "agent": "Añade `--json`: un documento con un resumen, los cambios de esquema y un registro de cada diferencia. El código de salida es 0 incluso cuando las bases de datos difieren, así que el agente lee el resumen para decidir."
        },
        "copy": {
          "title": "Copia de seguridad, restauración y movimiento de tablas sin columnas de fecha",
          "text": "Copia tablas entre bases de datos o exporta una base de datos a archivos planos que deben ir en Git. Compara el resultado con el origen para demostrarlo.",
          "agent": "Estos imprimen progreso y errores en stderr y no tienen `--json` hoy. Termina con `datatug compare --json` para obtener un veredicto que el agente pueda leer. Las fechas y claves foráneas tienen límites conocidos, listados en la página."
        },
        "queryRun": {
          "title": "Ejecuta una consulta y obtén filas",
          "text": "Ejecuta una consulta contra una URL de base de datos e imprime las filas como JSON, JSONL, CSV o YAML en stdout. Se aplican las políticas de acceso a menos que se desactiven.",
          "agent": "Usa `--format json` y lee stdout. Las políticas que se aplicaron se informan en stderr, así el agente ve qué se retuvo."
        },
        "scanShow": {
          "title": "Lee la estructura de una base de datos",
          "text": "Escanea una base de datos en un proyecto de DataTug y luego imprime sus esquemas, tablas, columnas y claves primarias.",
          "agent": "`datatug show --format json` imprime el mismo listado como un único documento JSON; la forma de texto es estable, así que se pueden comparar dos ejecuciones."
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "Qué lee un agente",
      "accent": "de compare.",
      "lede": "El JSON de la ejecución de compare en datatug.io: dos copias de Northwind, y en la derecha cambiaron dos precios, se añadió una categoría, se eliminó un transportista y se añadió una columna. Abajo se muestra un transportista.",
      "command": "El comando",
      "output": "La salida"
    },
    "gap": {
      "id": "commands-gap",
      "title": "Dónde se detiene el plugin.",
      "accent": "Por ahora.",
      "lede": "El plugin tiene skills para install, init, projects, scan, validate y serve. Compare, copy y export, query run y show no tienen skill, así que un agente los ejecuta en un shell. Un skill para cada uno es un trabajo futuro, no algo con lo que contar hoy.",
      "link": "Ver todos los skills y su estado"
    },
    "checked": "Ejecutado con datatug {version} el {date}, solo con datos de muestra públicos. No se hacen afirmaciones sobre otras bases de datos, velocidad o escala."
  },
  "meaning": {
    "id": "meaning",
    "title": "Dale significado a la IA,",
    "accent": "no solo esquema.",
    "lede": "Un esquema dice que BillingCountry es texto. Un significado dice que es un país, que otros sistemas conocen como IE o IRL, y cuán seguros estamos de cada hecho. Ese es el trabajo de MeaningGraph. Conectarlo a DataTug está planificado.",
    "points": [
      {
        "title": "El conocimiento tiene una fuente",
        "text": "Cada hecho indica si proviene del esquema, de una persona, de los datos o de un modelo."
      },
      {
        "title": "Funciona en ambos sentidos",
        "text": "DataTug leerá MeaningGraph antes de consultar a un modelo, y escribirá lo que confirmes."
      },
      {
        "title": "El significado cruza sistemas",
        "text": "El mismo país puede ser un nombre, un alias, un código ISO. El significado es lo que los conecta."
      }
    ],
    "frameTitle": "Un valor, seguido a través de tres fuentes",
    "badge": "Valores reales, vista de concepto",
    "pickLabel": "Sigue este valor",
    "pickHelp": "Elige un país tal como lo almacena Chinook.",
    "graphLabel": "Cómo se conecta un valor a través de las fuentes",
    "nodeHint": "Selecciona un nodo para ver su evidencia.",
    "evidenceTitle": "Evidencia",
    "conceptTag": "Concepto",
    "note": "un valor, tres fuentes",
    "nodes": {
      "source": {
        "kind": "Valor de Chinook",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "Significado",
        "sub": "qué es este valor"
      },
      "alias": {
        "kind": "Fila de alias",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "Códigos ISO 3166",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "Banco Mundial",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "significa",
      "resolvesVia": "vía",
      "hasCodes": "códigos",
      "joinsOn": "se une por"
    },
    "evidence": {
      "storedAsText": "Almacenado como texto en Chinook: el valor es el nombre \"{name}\", no un código.",
      "distinct": "Países de facturación distintos en Chinook: {total}. Cada uno tiene una fila de alias.",
      "conceptMeaning": "En MeaningGraph este campo se declararía como Geo.Country. Aún no existe tal registro: este nodo es un concepto.",
      "aliasExact": "El alias \"{name}\" coincide con el nombre de país ISO y se asigna a la clave {key}. Alias como este: {exact} de {total}.",
      "aliasManual": "El alias \"{name}\" se emparejó manualmente con \"{iso}\" (clave {key}), porque los nombres difieren. Alias que necesitaron esto: {manual} de {total}.",
      "isoStandard": "Códigos {iso2} y {iso3}, del registro ISO 3166 con la clave {key}.",
      "seriesDeclared": "Serie del Banco Mundial SP.POP.TOTL, población total, {year}.",
      "joinedOnKey": "Unido por la clave de país {key}, que da una población de {pop} millones."
    },
    "populationLine": "Población {pop} millones",
    "status": "Los valores, la tabla de alias y las cifras de población provienen de la ejecución real. El nodo de significado Geo.Country es un concepto: la integración con MeaningGraph está planificada."
  },
  "learn": {
    "id": "learn",
    "title": "Aprende mientras trabajas,",
    "accent": "y verifica antes de creer.",
    "lede": "Las consultas, las uniones y la forma en que navegas dejan evidencia. La idea: DataTug convierte la evidencia repetida en conocimiento que puedes confirmar, y luego lo reutiliza sin volver a consultar a un modelo.",
    "frameTitle": "Una relación que DataTug notó",
    "badge": "Concepto",
    "evidence": [
      "Usado como país en cada consulta guardada que lo toca",
      "Valores verificados contra la lista de referencia. Coincidencias: {n} de {n}",
      "Aún no confirmado por nadie"
    ],
    "confirm": "Confirmar para el equipo",
    "reset": "Deshacer",
    "confirmedLine": "Confirmado por ti. La próxima investigación consulta esto en lugar de preguntar a un modelo.",
    "cycleTitle": "Infiere una vez. Verifica. Recuerda. Reutiliza.",
    "cycle": [
      {
        "name": "Infiere",
        "text": "Un patrón o un modelo propone qué significa algo."
      },
      {
        "name": "Verifica",
        "text": "DataTug comprueba la propuesta contra los datos reales."
      },
      {
        "name": "Recuerda",
        "text": "Lo que se sostiene se guarda, con su evidencia, en el proyecto."
      },
      {
        "name": "Reutiliza",
        "text": "La próxima investigación comienza desde lo que ya se sabe."
      }
    ],
    "compoundTitle": "Cada investigación hace más inteligente a la siguiente.",
    "compoundLede": "El objetivo de diseño para una pregunta que se hace una y otra vez:",
    "compound": [
      {
        "when": "Primera vez",
        "text": "Un modelo ayuda a planificar. Una persona confirma el mapeo.",
        "cost": "Llamadas al modelo: varias"
      },
      {
        "when": "Segunda vez",
        "text": "Se consulta el mapeo. Sin modelo para ese paso.",
        "cost": "Llamadas al modelo: menos"
      },
      {
        "when": "Ruta conocida",
        "text": "Cada paso es conocido. Esto es lo que ya es la ejecución de demostración real.",
        "cost": "Llamadas al modelo: ninguna"
      }
    ],
    "status": "Aprender de tu trabajo es una idea que estamos probando. El ciclo es el objetivo de diseño, no un comportamiento ya disponible."
  },
  "decide": {
    "id": "decide",
    "title": "No todo paso",
    "accent": "necesita un modelo grande.",
    "lede": "DataTug está diseñado para recurrir primero al mecanismo fiable más ligero y decir cuál utilizó: lo que ya se sabe, luego un modelo de decisión pequeño, luego un modelo grande y luego tú.",
    "rungs": [
      {
        "name": "Conocimiento determinista",
        "when": "cuando lo sabemos",
        "text": "Esquema, significados confirmados, datos de referencia, consultas guardadas. Gratis, instantáneo, repetible."
      },
      {
        "name": "Un modelo de decisión ligero",
        "when": "cuando podemos",
        "text": "Jev, un modelo de decisión de TypeSafe AI, clasifica tablas, campos y rutas de unión candidatas. Luego el esquema verifica la elección."
      },
      {
        "name": "IA generativa",
        "when": "cuando lo necesitamos",
        "text": "Preguntas nuevas, planes que nadie ha visto, explicaciones en lenguaje sencillo."
      },
      {
        "name": "Una persona",
        "when": "cuando la confirmación importa",
        "text": "Tú confirmas lo que se considerará fiable de ahora en adelante."
      }
    ],
    "exampleTitle": "¿Qué tablas son relevantes para esta pregunta?",
    "exampleBadge": "Concepto",
    "exampleNote": "Clasificadas por Jev, un modelo de decisión de TypeSafe AI. Luego la tabla elegida se valida contra el esquema.",
    "exampleChosen": "Elegida"
  },
  "provenance": {
    "id": "provenance",
    "title": "Humanos e IA",
    "accent": "construyen comprensión juntos.",
    "lede": "No todo conocimiento merece la misma confianza. DataTug está diseñado para mantener la diferencia visible en cada afirmación, de modo que puedas distinguir lo declarado de lo supuesto.",
    "legendLabel": "Clases de procedencia",
    "exampleBadge": "Ejemplo",
    "exampleLines": [
      "Visto en consultas repetidas",
      "Valores verificados con datos",
      "Confirmado por el equipo"
    ],
    "exampleCaption": "La reutilización entonces no necesita llamada al modelo."
  },
  "investigate": {
    "id": "investigate",
    "title": "Investiga,",
    "accent": "no solo generes SQL.",
    "lede": "Una consulta es un paso dentro de una investigación. DataTug está construido en torno a todo el proceso: la pregunta, el camino que seguiste, la evidencia y lo que aprendiste en el trayecto.",
    "lanesLabel": "Tres formas de trabajar con datos",
    "lanes": [
      {
        "name": "Un cliente de base de datos",
        "flow": [
          "Tú",
          "SQL",
          "Base de datos"
        ]
      },
      {
        "name": "Un cliente de base de datos con IA",
        "flow": [
          "Tú o un agente",
          "SQL generado",
          "Base de datos"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "Tú + IA",
          "Investigación",
          "Significado",
          "Datos conectados",
          "Evidencia",
          "Conocimiento reutilizable"
        ]
      }
    ],
    "waysTitle": "Formas de entrar",
    "ways": [
      "Lenguaje natural",
      "SQL",
      "TugQL",
      "Navegación",
      "Tablas",
      "Gráficos",
      "CLI",
      "TUI",
      "Agentes"
    ],
    "waysText": "Se complementan entre sí. Usa la que sea más rápida para el siguiente paso, escribas o no SQL.",
    "differsTitle": "Qué es diferente",
    "differs": {
      "meaning": {
        "title": "El agente ve el significado",
        "text": "No solo los nombres de tablas y columnas, sino lo que representan."
      },
      "sources": {
        "title": "Funciona entre fuentes",
        "text": "Combina una base de datos con un conjunto de datos externo en una sola consulta."
      },
      "memory": {
        "title": "Recuerda entre sesiones",
        "text": "Lo que confirmaste sigue ahí la próxima vez, junto con su evidencia."
      },
      "session": {
        "title": "Una sesión, tres interfaces",
        "text": "La web, la interfaz de terminal y la CLI trabajan sobre la misma sesión."
      }
    }
  },
  "data": {
    "id": "data",
    "title": "No hagas que la IA adivine",
    "accent": "lo que puede consultar.",
    "lede": "Chinook dice \"USA\", los datos de población dicen \"us\", e ISO llama al mismo país USA y \"United States\". Eso es un dato que se consulta, no algo que un modelo deba deducir de nuevo en cada pregunta. Así que guárdalo como una tabla: almacenado una vez, versionado, revisado como código.",
    "mapTitle": "Datos de referencia: country_aliases",
    "mapBadge": "Datos de demo reales",
    "mapColumns": [
      "alias",
      "country",
      "cómo se emparejó"
    ],
    "matchExact": "coincide con el nombre ISO",
    "matchManual": "emparejado a mano",
    "mapCaption": "Los tres nombres que necesitaron a una persona, y uno que no. El mapeo es dato de primera clase, no algo que un modelo vuelva a inferir en cada pregunta.",
    "fileTitle": "La misma fila, como archivo en Git",
    "fileBadge": "Archivo real",
    "note": "revisable en una pull request",
    "kindsTitle": "Cuatro tipos de datos de investigación duraderos",
    "kinds": [
      {
        "name": "Datos de referencia",
        "text": "Países, monedas, ids internos y estándares, mapeos de estado, lookups."
      },
      {
        "name": "Snapshots",
        "text": "Copias puntuales para incidentes, fallos de tests, ensayos de migración y fixtures de regresión."
      },
      {
        "name": "Datos en caché",
        "text": "Datos externos o costosos que se guardan para obtenerlos una vez, no en cada ejecución."
      },
      {
        "name": "Datos de sesión",
        "text": "Registros seleccionados, transacciones sospechosas, joins intermedios y mapeos temporales."
      }
    ],
    "homesTitle": "Dónde vive",
    "homes": {
      "ingitdb": {
        "text": "inGitDB ya está disponible: archivos legibles por humanos en Git, ramificables, revisables en una pull request y reproducibles en CI. Gestionar los datos del proyecto de este modo desde dentro de DataTug está planificado."
      },
      "ovdb": {
        "text": "OVDB y su Directorio público ya están disponibles, ofreciendo una forma común de descubrir y describir fuentes de datos muy diversas. El descubrimiento automático de fuentes dentro de DataTug a través del Directorio está planificado."
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "Una inteligencia,",
    "accent": "muchas interfaces.",
    "lede": "La sesión pertenece a DataTug, no a la interfaz. Empieza en la terminal, abre la tabla en el navegador y vuelve con el mismo contexto. O al revés.",
    "termTitle": "Terminal",
    "webTitle": "DataTug.app",
    "illustrative": "Ilustrativo",
    "term": {
      "session": "Sesión",
      "synced": "sincronizada",
      "done": "Chinook combinado con la población del Banco Mundial.",
      "open": "o  abrir tabla en el navegador"
    },
    "web": {
      "session": "Sesión",
      "resumed": "Continuada desde tu terminal",
      "back": "Vuelve a la terminal cuando quieras; es la misma sesión."
    },
    "note": "la misma sesión, en ambos lugares",
    "channelsTitle": "Scripts y vistas embebidas",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "Comandos de una sola ejecución para pipelines y scripts, con IA gestionada integrada."
      },
      "embeds": {
        "name": "Embeds",
        "text": "Coloca una tabla o un gráfico en vivo en cualquier página."
      }
    },
    "modelsTitle": "Tu modelo, o el nuestro.",
    "modelsText": "DataTug AI no está atado a un solo proveedor.",
    "models": {
      "byok": {
        "name": "Trae tu propia clave",
        "text": "Usa tu propia clave de API con el proveedor en el que ya confías, en el navegador o en la CLI."
      },
      "managed": {
        "name": "IA gestionada",
        "text": "IA gestionada por DataTug sin clave que configurar: en la CLI y en la app web. Tus prompts, el esquema y el texto de la consulta van a la nube. Los valores de las filas no."
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "Cuando una respuesta necesita más que texto,",
    "accent": "haz aparecer una Burbuja.",
    "lede": "Una Burbuja es una pequeña superficie interactiva, como una cuadrícula, un gráfico o un inspector, que aparece dentro de la conversación y se compone con otras para formar herramientas más ricas. UIBubbles es el estándar abierto para ellas.",
    "frameTitle": "Chatea con Burbujas",
    "badge": "Concepto",
    "user1": "Muestra los principales países como una cuadrícula.",
    "user2": "Gráficalo.",
    "user3": "¿Por qué {name} se asigna a {iso3}?",
    "ai1": "Aquí están los países, ordenados por ventas por millón de personas.",
    "ai2": "Graficado y vinculado a la cuadrícula.",
    "ai3": "Aquí está la evidencia para esa asignación.",
    "pop": "Haz aparecer una Burbuja",
    "bubbleNames": {
      "grid": "Cuadrícula",
      "chart": "Gráfico",
      "inspector": "Inspector"
    },
    "gridHead": [
      "País",
      "Por millón"
    ],
    "inspectorLines": [
      "Asignado desde \"{name}\" mediante datos de referencia del proyecto",
      "Nombres comprobados: {n}. Resueltos: {n}."
    ],
    "note": "Este es un concepto construido manualmente de la experiencia. El entorno de ejecución de Burbujas está planificado.",
    "link": "Acerca de UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "El conocimiento no debería reiniciarse",
    "accent": "en cada etapa del desarrollo.",
    "lede": "Lo que una etapa aprende sobre los datos debería estar disponible para la siguiente. El objetivo de DataTug y MeaningGraph es llevarlo desde la primera idea hasta el soporte diario.",
    "stagesLabel": "Etapas del desarrollo de software",
    "stages": [
      {
        "name": "Imaginar",
        "text": "Explora los datos y el conocimiento del dominio que ya existen."
      },
      {
        "name": "Diseñar",
        "text": "Define entidades, significados, identificadores, relaciones y asignaciones."
      },
      {
        "name": "Desarrollar",
        "text": "Los desarrolladores y agentes usan lo que se sabe, y retroalimentan los descubrimientos."
      },
      {
        "name": "Probar",
        "text": "Investiga fallos, compara entornos y conserva los casos límite que encuentres."
      },
      {
        "name": "Operar",
        "text": "El soporte y los agentes investigan el comportamiento real con todo lo aprendido hasta ahora."
      }
    ],
    "incidentTitle": "Un incidente es un estado, no una sexta etapa.",
    "incidentText": "Puede ocurrir mientras desarrollas, en pruebas, en preproducción o en producción. Un incidente temprano es un regalo: muestra un problema antes que los clientes, mientras todavía es barato de corregir.",
    "incidentMark": "Incidente posible",
    "incidentFlow": "Cada uno inicia una investigación enfocada, y lo que enseña fluye de vuelta al trabajo futuro.",
    "saying": "El mejor incidente en producción es el que ya se detectó en las pruebas."
  },
  "incidentius": {
    "id": "incidentius",
    "title": "La presión revela la verdad.",
    "accent": "Consérvala.",
    "quote": "Los incidentes son momentos de alta presión en los que afloran verdades importantes sobre los sistemas y los datos. Conserva esas verdades en lugar de perderlas cuando termina el incidente.",
    "roles": [
      {
        "name": "DataTug",
        "text": "Te ayuda a investigar mientras está ocurriendo."
      },
      {
        "name": "MeaningGraph",
        "text": "Conserva lo que se estableció: significados, relaciones y conocimiento de diagnóstico."
      },
      {
        "name": "Incidentius",
        "text": "Retiene el incidente en sí: el evento, el contexto y la respuesta."
      }
    ],
    "reuse": "La idea: los descubrimientos mantienen su vínculo con el incidente que los enseñó, y vuelven en incidentes futuros, en el desarrollo, en las pruebas de regresión y en la prevención.",
    "cta": "Visita Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "El control",
    "accent": "va primero.",
    "lede": "Dirigir la IA hacia datos de producción debería ser seguro por diseño. Esto es exactamente lo que se cumple hoy y lo que aún queda por delante, afirmación por afirmación.",
    "listLabel": "Capacidades de seguridad y su estado",
    "items": {
      "local-execution": "Ejecuta DataTug en tu propia máquina, junto a tus datos: las consultas se ejecutan localmente. Con IA gestionada, tus prompts, el esquema y el texto de la consulta van a la nube. Los valores de las filas no.",
      "access-policies": "Delimita lo que un rol puede leer mediante consultas guardadas con políticas aplicadas, hoy en fuentes SQLite e inGitDB. Sin ninguna política definida, el acceso no está restringido, y el visor de bases de datos de terminal todavía no aplica políticas.",
      "readonly-connections": "Conéctate a una fuente en modo de solo lectura, para que una investigación no pueda modificarla.",
      "approval-gates": "Aprueba un paso de la investigación antes de que se ejecute, en lugar de confiar en todo un plan de una vez.",
      "meaning-masking": "Enmascara valores sensibles en el servidor, guiándote por lo que significa un campo en lugar de por su nombre.",
      "model-data-controls": "Decide qué llega a un modelo externo, hasta el nivel de campo.",
      "audit-trail": "Un registro de auditoría que es el mismo registro que la procedencia: quién o qué hizo esto, a partir de qué evidencia."
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "Cómo las piezas",
    "accent": "encajan.",
    "lede": "Las conociste una a una arriba. Cada una tiene una función, y ninguna es necesaria para empezar.",
    "youAreHere": "El espacio de trabajo",
    "visit": "Visitar {name}"
  },
  "fit": {
    "id": "fit",
    "title": "Para quién es hoy,",
    "accent": "y quién debería esperar.",
    "lede": "DataTug está en sus inicios. Aquí tienes a quién ya sirve bien, y quién debería esperar.",
    "bestTitle": "Mejor encaje hoy",
    "best": [
      "Investigas datos que viven en más de un lugar.",
      "Alternas entre terminal y navegador y quieres la misma sesión en ambos.",
      "Quieres usar tu propia clave de modelo, o usar IA gestionada en la CLI o el navegador.",
      "Te gustan las herramientas que puedes inspeccionar, automatizar con scripts y ejecutar tú mismo.",
      "Prefieres dar forma al significado y la procedencia con nosotros antes que esperar a que otros lo hagan."
    ],
    "notDemo": {
      "live": "Hoy necesitas guardar y compartir una investigación en la aplicación. Guardar una investigación y clonar el proyecto de demostración están planificados.",
      "preview": "Hoy necesitas un rastro de evidencia paso a paso en la aplicación. Está en desarrollo; esta página muestra el prototipo."
    },
    "notTitle": "Aún no es el mejor encaje",
    "not": [
      "Necesitas una IA que ya sepa qué significan tus campos. La integración con MeaningGraph está planificada.",
      "Necesitas un generador de paneles para muchos equipos. DataTug investiga; no es una suite de BI.",
      "Quieres configuración en un clic para cada agente. El servidor MCP local necesita un daemon de DataTug en ejecución y una configuración de cliente stdio.",
      "Necesitas enmascaramiento del lado del servidor y puertas de aprobación para datos de producción. Ambos están planificados."
    ]
  },
  "status": {
    "id": "status",
    "title": "Lo que funciona hoy,",
    "accent": "y lo que aún está por venir.",
    "lede": "Esta lista refleja el estado de las capacidades de DataTug. La disponibilidad de los proyectos del ecosistema se describe por separado.",
    "legendTitle": "Qué significan las etiquetas",
    "legend": {
      "available": "Publicado. Puedes usarlo hoy.",
      "preview": "Funciona de principio a fin, pero aún no en todas partes.",
      "in-development": "En construcción ahora. No cuentes con ello todavía.",
      "planned": "Diseñado y programado, no iniciado.",
      "exploring": "Una idea que estamos probando. Puede cambiar o descartarse."
    }
  },
  "install": {
    "copy": "Copiar instrucciones de instalación",
    "copiedButton": "Copiado",
    "copied": "Copiado. Pégalo en tu agente de IA.",
    "failed": "Tu navegador no permitió copiar. La frase de abajo está seleccionada: cópiala con Ctrl+C o Cmd+C.",
    "fallback": "Pega esto en tu agente de IA:",
    "copiesHint": "Copia las instrucciones para tu agente de IA.",
    "prompt": {
      "skills": "Lee {url} y sigue la guía para configurar DataTug por mí. Pregúntame antes de instalar nada o de cambiar cualquier ajuste.",
      "perimeter": "Lee {url} y sigue la guía para configurar DataTug Perimeter por mí. Pregúntame antes de instalar nada o de cambiar cualquier ajuste."
    },
    "read": "Leer la guía que recibe tu agente",
    "works": "Probado con Claude Code y DeepSeek Harness; funciona con cualquier agente que pueda leer una página web. La guía indica a tu agente que pregunte antes de cada cambio y que nunca pida contraseñas de bases de datos."
  },

  "problems": {
    "id": "ai-problems",
    "title": "Tres problemas",
    "accent": "con los que se topa todo equipo que usa agentes de IA.",
    "lede": "DataTug responde a cada uno con una parte de la misma plataforma. Juntas son más fuertes.",
    "label": "Tres problemas de los agentes de IA con los datos",
    "items": {
      "access": {
        "kicker": "Acceso sin control",
        "title": "Un agente con la contraseña de tu base de datos puede hacer cualquier cosa.",
        "text": "Perimeter se está construyendo para poner un límite entre el agente y los datos: acceso acotado a lo que la tarea necesita, campos sensibles enmascarados y cambios solo después de que los apruebes.",
        "link": "Cómo funciona Perimeter",
        "artAlt": "Un rompeolas de puerto pintado: el remolcador pasa por la única compuerta abierta mientras los demás canales están cerrados con boyas."
      },
      "meaning": {
        "kicker": "Sin comprensión",
        "title": "Los agentes no saben qué significan tus datos.",
        "text": "MeaningGraph se está construyendo para registrar qué significan las tablas y las columnas y cómo se relacionan. Las habilidades de DataTug ya enseñan hoy a tu agente los comandos que leen tus datos.",
        "link": "Cómo funciona el significado",
        "artAlt": "Un navegante estudia una carta marina cuyas islas están unidas por finos hilos azules."
      },
      "investigate": {
        "kicker": "Investigaciones perdidas",
        "title": "A los agentes les cuesta seguir un problema a través de varios sistemas.",
        "text": "Detective se está construyendo para guardar el caso: los registros seguidos, las consultas ejecutadas y lo que se encontró, para que tú y el agente trabajen con la misma evidencia. Las habilidades dan al agente los comandos.",
        "link": "Cómo funcionan las investigaciones",
        "artAlt": "Al anochecer, el foco del remolcador ilumina una pila de contenedores entre muchas en el muelle."
      }
    },
    "meetTitle": "Dónde se encuentran",
    "meet": [
      "Perimeter decide qué puede leer cada habilidad y cada paso de una investigación.",
      "MeaningGraph le dice a Detective cómo se relacionan los registros de distintos sistemas.",
      "Las habilidades son la vía por la que tu agente llega a los tres."
    ]
  },

  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter: acceso controlado a los datos para agentes de IA | DataTug.ai",
      "description": "DataTug Perimeter se está construyendo para dar a los agentes de IA acceso acotado a tus datos, enmascarar los campos sensibles antes de que lleguen al agente y ejecutar cambios solo después de que los apruebes. Qué funciona hoy y cómo empezar."
    },
    "eyebrow": "DataTug Perimeter",
    "title": "Define un perímetro",
    "accent": "para tus agentes de IA.",
    "lede": "Deja que un agente trabaje con tus bases de datos sin darle las llaves. Perimeter se está construyendo para decidir qué puede leer, ocultar lo que no debe ver y preguntarte antes de que cambie algo.",
    "cta": "Define el perímetro de tus agentes",
    "skillsLink": "¿Solo quieres las habilidades? Ve a la página de habilidades",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "Tres controles",
      "accent": "entre un agente y tus datos.",
      "lede": "Cada uno dice qué funciona hoy y qué queda por delante.",
      "items": {
        "access": {
          "title": "Controla el acceso",
          "text": "Decide qué bases de datos, tablas, filas y campos puede leer un agente. Hoy: solo lectura por defecto y políticas de acceso en archivos locales que `datatug query run` aplica antes de leer una fila; una política puede denegar todo lo que sus reglas no permiten.",
          "artAlt": "Un rompeolas de puerto pintado: el remolcador pasa por la única compuerta abierta mientras los demás canales están cerrados con boyas."
        },
        "mask": {
          "title": "Enmascara los campos sensibles",
          "text": "Los correos, teléfonos, tokens y otros valores sensibles se enmascararán antes de llegar al agente, para que nunca entren en su contexto ni lleguen al proveedor de su modelo. Hoy una política local puede dejar fuera campos con una lista de campos permitidos.",
          "artAlt": "El buque portacontenedores DATA es remolcado por la puerta del puerto con algunos de sus contenedores cubiertos con lonas."
        },
        "approve": {
          "title": "Aprueba los cambios",
          "text": "Un agente pedirá un cambio concreto, con su motivo y un límite de tiempo. Tú lo apruebas y solo se ejecuta esa operación. Hoy los agentes no pueden escribir a través de DataTug.",
          "artAlt": "Una torre de señales del puerto muestra una única luz verde mientras el remolcador cruza la línea de boyas."
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "Escenario ilustrativo",
      "title": "Un cliente no puede iniciar sesión.",
      "accent": "Cómo lo resolverá un agente dentro del perímetro.",
      "lede": "Un ejemplo de hacia dónde va Perimeter, no la grabación de una ejecución real. El enmascarado, la aprobación acotada y el registro de auditoría están planificados.",
      "stepsLabel": "El escenario, paso a paso",
      "artAlt": "De noche, el remolcador descansa junto a una pequeña oficina del muelle con una ventana iluminada y un cuaderno de bitácora abierto en su borda.",
      "steps": {
        "ask": {
          "title": "Tú se lo pides al agente",
          "text": "El cliente 4182 dice que no puede iniciar sesión. Averigua por qué."
        },
        "read": {
          "title": "Lee dentro de su alcance",
          "text": "Puede leer la tabla de cuentas, y solo la fila de ese cliente."
        },
        "mask": {
          "title": "Los valores sensibles llegan enmascarados",
          "text": "Ve que la cuenta se bloqueó tras cinco intentos fallidos. El correo y el teléfono le llegan enmascarados."
        },
        "request": {
          "title": "Pide un único cambio",
          "text": "Desbloquear la cuenta 4182: una fila, un campo, durante 15 minutos, con su motivo."
        },
        "approve": {
          "title": "Tú apruebas",
          "text": "Ves exactamente qué cambiará y por qué, y lo apruebas."
        },
        "run": {
          "title": "Solo se ejecuta esa operación",
          "text": "Se ejecuta el desbloqueo. Cualquier otra cosa que intente el agente se rechaza."
        },
        "audit": {
          "title": "Queda registrado",
          "text": "Quién lo pidió, quién lo aprobó, qué se ejecutó y cuándo, en un único registro de auditoría."
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Lo que Perimeter puede prometer,",
      "accent": "y lo que no.",
      "items": {
        "local": {
          "title": "DataTug local no es IA sin conexión",
          "text": "DataTug se ejecuta en tu equipo, junto a tus datos. El modelo de tu agente puede que no: lo que el agente lee va al proveedor de su modelo, salvo que uses un modelo local."
        },
        "before": {
          "title": "El enmascarado tiene que ocurrir antes del agente",
          "text": "Una vez que un valor está en el contexto de un agente, nada puede recuperarlo. Por eso Perimeter está diseñado para enmascarar de camino al agente, no después."
        },
        "bypass": {
          "title": "Solo se sostiene si el agente no puede rodearlo",
          "text": "Si el agente también tiene la contraseña de la base de datos, una cadena de conexión en su entorno u otra vía a los datos, Perimeter no puede detenerlo. Da a tu agente DataTug, no tus credenciales."
        },
        "today": {
          "title": "Lo que funciona hoy",
          "text": "Acceso de solo lectura por defecto, una lista de tablas exactas permitidas para lectura y políticas de acceso locales que aplica la propia CLI. Esas políticas mantienen a un agente honesto dentro de los límites; no son una barrera frente a un agente que puede ejecutar otros comandos."
        }
      },
      "docs": "Políticas de acceso en la documentación",
      "mcpDocs": "MCP local: configuración y privacidad"
    },
    "closing": {
      "title": "Empieza con una base de datos.",
      "accent": "Quédate con las llaves.",
      "text": "Tu agente configura la CLI y las habilidades de DataTug, te explica lo que Perimeter puede hacer hoy en tu equipo y te pregunta antes de cada cambio.",
      "pricing": "Ver planes y precios"
    }
  },

  "start": {
    "id": "start",
    "title": "Vívelo primero.",
    "accent": "Instala cuando estés convencido.",
    "live": {
      "lede": "La demostración no necesita cuenta ni instalación. Haz una pregunta, ve la respuesta como una cuadrícula y un gráfico, y abre los pasos que hay detrás.",
      "ask": {
        "name": "Preguntar",
        "text": "Ejecuta una pregunta en la demostración en vivo, sin registro."
      }
    },
    "preview": {
      "lede": "La demostración en vivo está en desarrollo. Hoy puedes recorrer el prototipo en esta página, o instalar la CLI y ejecutar la consulta real tú mismo.",
      "ask": {
        "name": "Preguntar",
        "text": "Pronto: ejecuta una pregunta en la demostración en vivo, sin registro. Hoy: el prototipo en esta página."
      }
    },
    "install": "Instalar la CLI",
    "docs": "Leer la documentación",
    "journeyTitle": "Qué pasa después",
    "journey": {
      "inspect": {
        "name": "Inspeccionar",
        "text": "Abre cualquier paso de la investigación y ve el resultado como una cuadrícula y un gráfico."
      },
      "keep": {
        "name": "Guardarlo",
        "text": "Guardar una investigación, clonar el proyecto de demostración y conectar tus propios datos están planificados."
      }
    },
    "free": "La CLI es gratuita para uso personal y empresarial dentro de los límites del plan Gratuito.",
    "freeLink": "Ver precios",
    "skills": "Las habilidades de IA son de código abierto (MIT).",
    "skillsLink": "Habilidades en GitHub"
  }
};
