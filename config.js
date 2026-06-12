// ============================================================
//  ARCHIVO DE CONFIGURACIÓN DEL FORMULARIO
//  Edita este archivo para agregar, quitar o modificar preguntas.
//  NO necesitas tocar formulario.html
// ============================================================

const CONFIG = {

  // ----------------------------------------------------------
  //  PROGRAMAS Y SUS LÍNEAS DE PRODUCCIÓN
  //  Para agregar un programa: copia un bloque y edítalo.
  //  Para agregar una línea: agrega una cadena al array "lineas".
  // ----------------------------------------------------------
  programas: [
    {
      id: "32XX",
      nombre: "32XX",
      lineas: [
        "REAR OBJ ALARM",
        "EPS JUMPER",
        "REAR DOOR LH",
        "REAR DOOR RH",
        "DOOR PREMIUM/BASE RH",
        "DOOR PREMIUM/BASE LH",
        "HEADLINER",
        "ENGINE",
        "DOOR TRIM RH",
        "CHASSIS 32XX",
        "IP 2 31XX-2",
        "IP 1 31XX-2",
        "BODY 2 32XX",
        "CHASSIS 2",
        "BODY 3 32XX",
        "ENGINE2 L3B",
        "BODY 1 32XX",
        "BODY 4 32XX",
        "SERVICIOS"
      ]
    },
    {
      id: "Y2XX",
      nombre: "Y2XX",
      lineas: [
        "RH/LH DOOR",
        "ROOF CONSOLE",
        "OBJ ALARM",
        "FRONT FASCIA",
        "BATTERY CABLE",
        "BODY EXTENSION",
        "CHASSIS",
        "CMPT Y2",
        "BODY CROSS",
        "FLR CONSOLE Y2XX",
        "ENGINE LT6",
        "FRONT COMPARTMENT",
        "BODY Y2XX RHD",
        "BODY Y2XX LHD",
        "IP Y2XX RHD",
        "IP Y2XX LHD",
        "CROSSBODY",
        "ENGINE LT2",
        "DOR TRIM RH",
        "ENGINE LS6"
      ]
    }
  ],

  // ----------------------------------------------------------
  //  PREGUNTAS BASE
  //  Estas preguntas aparecen para TODAS las líneas, siempre.
  //
  //  Tipos disponibles:
  //    "radio"    → opción única (botones)
  //    "checkbox" → opción múltiple
  //    "escala"   → escala del 1 al 5
  //    "texto"    → campo de texto libre
  //    "select"   → lista desplegable
  //
  //  Para agregar condiciones a una respuesta:
  //    En una opción, agrega: condicion: "id_pregunta_a_mostrar"
  //    La pregunta con ese id debe existir en preguntasCondicionales.
  // ----------------------------------------------------------
  preguntasBase: [
    {
      id: "turno",
      texto: "¿En qué turno trabajas?",
      tipo: "radio",
      opciones: ["1er turno", "2do turno", "3er turno"]
    },
    {
      id: "pregunta_base_2",
      texto: "[PREGUNTA BASE 2 — reemplaza este texto]",
      tipo: "radio",
      opciones: [
        { texto: "Opción A", condicion: "cond_opcion_a" },
        { texto: "Opción B", condicion: "cond_opcion_b" },
        { texto: "Opción C" }
      ]
    },
    {
      id: "pregunta_base_3",
      texto: "[PREGUNTA BASE 3 — reemplaza este texto]",
      tipo: "escala"
    },
    {
      id: "pregunta_base_4",
      texto: "[PREGUNTA BASE 4 — reemplaza este texto]",
      tipo: "texto"
    }
  ],

  // ----------------------------------------------------------
  //  PREGUNTAS CONDICIONALES
  //  Se muestran solo cuando una respuesta anterior las activa.
  //  El "id" aquí debe coincidir con el valor "condicion" arriba.
  // ----------------------------------------------------------
  preguntasCondicionales: {
    cond_opcion_a: {
      id: "cond_opcion_a",
      texto: "[Pregunta que aparece si seleccionaron Opción A]",
      tipo: "radio",
      opciones: ["Sí", "No", "N/A"]
    },
    cond_opcion_b: {
      id: "cond_opcion_b",
      texto: "[Pregunta que aparece si seleccionaron Opción B]",
      tipo: "escala"
    }
  },

  // ----------------------------------------------------------
  //  PREGUNTAS POR LÍNEA
  //  Preguntas adicionales que aplican SOLO a una línea específica.
  //  La clave debe ser el nombre exacto de la línea (igual que arriba).
  //
  //  Si una línea no tiene variaciones, simplemente no la incluyas aquí.
  // ----------------------------------------------------------
  preguntasPorLinea: {
    "CHASSIS 32XX": [
      {
        id: "chassis_32xx_q1",
        texto: "[Pregunta específica para CHASSIS 32XX]",
        tipo: "radio",
        opciones: ["Opción 1", "Opción 2", "Opción 3"]
      }
    ],
    "ENGINE": [
      {
        id: "engine_q1",
        texto: "[Pregunta específica para ENGINE]",
        tipo: "escala"
      },
      {
        id: "engine_q2",
        texto: "[Segunda pregunta específica para ENGINE]",
        tipo: "texto"
      }
    ],
    "IP Y2XX RHD": [
      {
        id: "ip_y2xx_rhd_q1",
        texto: "[Pregunta específica para IP Y2XX RHD]",
        tipo: "checkbox",
        opciones: ["Mesa 1", "Mesa 2", "Mesa 3"]
      }
    ],
    "IP Y2XX LHD": [
      {
        id: "ip_y2xx_lhd_q1",
        texto: "[Pregunta específica para IP Y2XX LHD]",
        tipo: "checkbox",
        opciones: ["Mesa 1", "Mesa 2"]
      }
    ]
    // Agrega más líneas con el mismo formato...
  },

  // ----------------------------------------------------------
  //  CONFIGURACIÓN DE GOOGLE SHEETS
  //  Reemplaza SHEET_URL con la URL de tu Google Apps Script
  //  (instrucciones en el README dentro del formulario.html)
  // ----------------------------------------------------------
  googleSheets: {
    url: "REEMPLAZA_CON_TU_APPS_SCRIPT_URL"
  }

};
