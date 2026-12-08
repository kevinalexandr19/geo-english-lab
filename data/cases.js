// Practice cases ("Caso práctico"). A unit can have several; they are listed in this order.
//
// id                        Stable key for the case. Never change or reuse it.
// title, document           English titles of the case and of the work document.
// goal                      What the learner practises (Spanish).
// headers, rows, note       The work document: a table, plus an optional note under it.
// decisions                 Questions about the document. answer is the index of the correct
//                           option; why explains it (Spanish). audio + transcript turn the
//                           question into a listening item.
// sound, soundTip, sounds   Pronunciation focus: title, tip (Spanish), phrases to play.
// pattern, patternTip,      Grammar focus: title, tip (Spanish), English example.
//   patternExample
// task, model, checks       Final written or spoken handover: instructions (Spanish), a model
//                           answer (English) and a self-check list (Spanish).
window.GEO = window.GEO || {};

GEO.cases = [
  {
    id: "vein-in-drill-core",
    unit: 1,
    title: "Describe a vein in drill core",
    document: "Core log · GH-04",
    goal: "Describe una observación y separa la interpretación geológica.",
    headers: ["Depth", "Observation"],
    rows: [
      ["42.0 m", "Narrow quartz vein, 8 mm thick"],
      ["42.3 m", "Small brassy grains; mineral identity unconfirmed"]
    ],
    decisions: [
      {
        prompt: "Which sentence belongs in the observation column?",
        options: [
          "The grains are definitely gold.",
          "Small brassy grains occur at 42.3 m.",
          "The vein is economically mineable."
        ],
        answer: 1,
        why: "El color y la profundidad están registrados. La identidad de los granos sigue pendiente."
      },
      {
        prompt: "Build the description in natural English.",
        options: ["A quartz narrow vein", "A vein narrow quartz", "A narrow quartz vein"],
        answer: 2,
        why: "El sustantivo principal va al final. Narrow describe el ancho y quartz indica la composición."
      }
    ],
    sound: "El sonido /θ/ de thick",
    soundTip: "Apoya suavemente la punta de la lengua entre los dientes y deja pasar aire. En thick se oye /θ/ y en tick se oye /t/.",
    sounds: ["thick", "tick", "Eight millimetres thick."],
    pattern: "Observación e interpretación",
    patternTip: "Usa el presente para describir la muestra y may para una identificación tentativa.",
    patternExample: "The vein contains brassy grains. They may be pyrite.",
    task: "Entrega al geólogo el dato de espesor, la profundidad de los granos y la identificación pendiente.",
    model: "The quartz vein is eight millimetres thick. Brassy grains occur at 42.3 metres. Their identity still needs to be confirmed.",
    checks: ["Describí el espesor con su unidad.", "Ubiqué los granos.", "Dejé clara la incertidumbre."]
  },
  {
    id: "drill-intercept",
    unit: 2,
    title: "Report a drill intercept",
    document: "Assay summary · DDH-12",
    goal: "Comunica una intersección sin confundir longitud perforada con espesor verdadero.",
    headers: ["From", "To", "Copper grade"],
    rows: [["120 m", "140 m", "0.85% Cu"]],
    note: "Distances measured along the hole. The angle between the hole and the mineralized zone is unknown.",
    decisions: [
      {
        prompt: "Which statement can you support?",
        options: [
          "True thickness is 20 m.",
          "The hole intersected 20 m of mineralization.",
          "The entire deposit grades 0.85% Cu."
        ],
        answer: 1,
        why: "140 − 120 = 20 m a lo largo del sondaje. Falta la geometría para estimar el espesor verdadero."
      },
      {
        prompt: "Which question would help you estimate true thickness?",
        options: [
          "What is the sample colour?",
          "Who named the hole?",
          "At what angle did the hole intersect the zone?"
        ],
        answer: 2,
        why: "La relación angular entre el sondaje y la zona permite interpretar la longitud interceptada."
      }
    ],
    sound: "Decimales y unidades",
    soundTip: "Lee cada cifra después del punto por separado. Repite el resultado completo para que el oyente pueda anotarlo.",
    sounds: ["zero point eight five percent copper", "one hundred and twenty metres"],
    pattern: "From, to y over",
    patternTip: "From y to indican los extremos del intervalo. Over introduce su longitud.",
    patternExample: "From 120 to 140 metres, the hole returned 0.85% copper over 20 metres.",
    task: "Redacta dos frases para exploración. Incluye ley, longitud perforada y la limitación geométrica.",
    model: "DDH-12 intersected 20 metres grading 0.85% copper from 120 metres downhole. True thickness is unknown.",
    checks: [
      "Incluí la ley y su unidad.",
      "Indiqué la longitud a lo largo del sondaje.",
      "Mencioné el espesor verdadero."
    ]
  },
  {
    id: "open-pit-shift-handover",
    unit: 3,
    title: "Open-pit shift handover",
    document: "Dispatch log · North pit",
    goal: "Entrega el turno de acarreo con ubicación, tonelaje y una consulta pendiente.",
    headers: ["Item", "Day shift"],
    rows: [
      ["Source", "Bench 12"],
      ["Destination", "North stockpile"],
      ["Ore hauled / plan", "1,350 t / 1,500 t"],
      ["Truck T-04", "Returned to service at 17:50"]
    ],
    decisions: [
      {
        prompt: "What belongs in the handover?",
        options: [
          "Ore haulage was 150 tonnes below plan.",
          "Ore haulage exceeded the plan by 150 tonnes.",
          "1,500 tonnes reached the stockpile."
        ],
        answer: 0,
        why: "Se transportaron 1.350 t frente a 1.500 t planificadas. La diferencia fue de 150 t por debajo de lo previsto."
      },
      {
        prompt: "Listen to the call. Which time should you log?",
        audio: "Dispatch to night shift. Truck T zero four returned at seventeen fifty. Please confirm.",
        transcript: "Truck T-04 returned at seventeen fifty.",
        options: ["17:15", "17:05", "17:50"],
        answer: 2,
        why: "Fifty corresponde a 50. Para confirmar por radio usa “Did you say one seven five zero?”"
      },
      {
        prompt: "The log gives a return time only. What do you ask maintenance?",
        options: [
          "Why did all the trucks stop?",
          "When did T-04 go out of service?",
          "Who approved the new stockpile?"
        ],
        answer: 1,
        why: "Para calcular la duración falta la hora inicial. El registro tampoco atribuye el déficit de tonelaje al camión."
      }
    ],
    sound: "Fifteen y fifty por radio",
    soundTip: "Al pronunciar los números aislados, contrasta fif-TEEN y FIF-ty. Escucha también la /n/ final de fifteen. Si hay ruido, confirma cifra por cifra.",
    sounds: ["fifteen", "fifty", "Did you say one seven five zero?"],
    pattern: "Origen, destino y diferencia",
    patternTip: "Usa from para el origen, to para el destino y below plan para una cantidad inferior a la programada.",
    patternExample: "We hauled ore from Bench 12 to the north stockpile.",
    task: "Entrega el turno al despachador entrante. Incluye ruta, diferencia con el plan y una pregunta sobre T-04.",
    model: "We hauled 1,350 tonnes from Bench 12 to the north stockpile, 150 tonnes below plan. T-04 returned at 17:50. When did it go out of service?",
    checks: [
      "Comuniqué origen y destino.",
      "Cuantifiqué la diferencia con el plan.",
      "Solicité la hora que falta."
    ]
  },
  {
    id: "drop-in-copper-recovery",
    unit: 4,
    title: "A drop in copper recovery",
    document: "Flotation shift report · Line 2",
    goal: "Compara resultados de flotación y pide el dato que ayudaría a investigarlos.",
    headers: ["Indicator", "Day", "Night"],
    rows: [
      ["Feed rate", "200 t/h", "200 t/h"],
      ["Feed grade", "0.80% Cu", "0.80% Cu"],
      ["Copper recovery", "90%", "87%"]
    ],
    note: "The grind-size result for the night shift is pending.",
    decisions: [
      {
        prompt: "How did recovery change?",
        options: [
          "It fell by 87 percentage points.",
          "It fell by three percentage points.",
          "It fell to three percent."
        ],
        answer: 1,
        why: "90% − 87% = 3 puntos porcentuales. La caída relativa respecto al 90% inicial es de aproximadamente 3,3%."
      },
      {
        prompt: "Which claim is supported by the shift report?",
        options: [
          "Coarser grinding caused the drop.",
          "Feed grade decreased overnight.",
          "Recovery fell while feed rate and grade stayed the same."
        ],
        answer: 2,
        why: "La tabla permite comparar los indicadores. El resultado de granulometría aún está pendiente."
      },
      {
        prompt: "Which question follows up on the missing result?",
        options: [
          "Is the night-shift grind-size result available?",
          "Why did feed tonnage double?",
          "When did the crusher stop?"
        ],
        answer: 0,
        why: "La pregunta solicita un dato concreto sin asumir una causa."
      }
    ],
    sound: "Vocales /ɪ/ y /iː/",
    soundTip: "Compara la vocal relajada de mill con la vocal más cerrada de meal. Practica después las palabras de planta mill y feed dentro de la frase.",
    sounds: ["mill", "meal", "Check the mill feed."],
    pattern: "Fell from, fell to, fell by",
    patternTip: "From introduce el valor inicial, to el final y by la magnitud del cambio.",
    patternExample: "Recovery fell from 90% to 87%, a drop of three percentage points.",
    task: "Prepara un informe breve de planta. Compara la recuperación, cita un dato estable y solicita el resultado pendiente.",
    model: "Copper recovery fell from 90% to 87%. Feed grade held at 0.80% copper. Could you confirm the night-shift grind size?",
    checks: [
      "Di ambos valores de recuperación.",
      "Identifiqué un indicador estable.",
      "Pedí el dato pendiente sin atribuir una causa."
    ]
  },
  {
    id: "unsafe-ground-underground",
    unit: 3,
    title: "Report unsafe ground",
    document: "Pre-shift inspection · Level 2",
    goal: "Comunica un peligro, la acción tomada y la condición para volver a entrar.",
    headers: ["Location", "Finding", "Action"],
    rows: [
      ["Drift 2N, 40 m", "Loose rock on the roof after the blast", "Area barricaded"],
      ["Drift 2N, 40 m", "Two rock bolts missing from the pattern", "Bolting crew requested"],
      ["Ramp, level 2", "Ventilation normal", "None"]
    ],
    note: "Scaling has not started. The drift stays closed until ground support is complete.",
    decisions: [
      {
        prompt: "Which instruction is correct for the next crew?",
        options: ["Do not enter Drift 2N until it is scaled and bolted.", "Drift 2N is safe because the ventilation is normal.", "Work carefully under the loose rock."],
        answer: 0,
        why: "La ventilación normal no resuelve el problema del techo. Faltan el desatado y el sostenimiento."
      },
      {
        prompt: "Listen to the call. When will the bolting crew arrive?",
        audio: "Shift boss to level two. The bolting crew will arrive at oh two thirty.",
        transcript: "The bolting crew will arrive at oh two thirty.",
        options: ["12:30", "02:30", "02:13"],
        answer: 1,
        why: "Oh two thirty corresponde a 02:30. Por radio, oh significa cero."
      },
      {
        prompt: "What do you ask the bolting crew when they finish?",
        options: ["Is ground support complete in Drift 2N?", "Why was the round blasted?", "Who installed the barricade?"],
        answer: 0,
        why: "El área se reabre cuando el sostenimiento está completo. Pide esa confirmación."
      }
    ],
    sound: "La r de rock y roof",
    soundTip: "La r inglesa no vibra. Curva la punta de la lengua hacia atrás sin tocar el paladar y redondea un poco los labios.",
    sounds: ["rock", "roof", "Loose rock on the roof."],
    pattern: "Must not y until",
    patternTip: "Must not expresa una prohibición. Until introduce la condición que debe cumplirse para levantarla.",
    patternExample: "Crews must not enter Drift 2N until it is scaled and bolted.",
    task: "Entrega el turno al supervisor entrante. Indica el peligro, la acción tomada y la condición para reabrir.",
    model: "There is loose rock on the roof of Drift 2N at 40 meters, and two rock bolts are missing. The area is barricaded, and the bolting crew arrives at 02:30. Crews must not enter until it is scaled and bolted.",
    checks: ["Ubiqué el peligro.", "Mencioné la barricada y la llegada del equipo de sostenimiento.", "Dije la condición para reabrir."]
  },
  {
    id: "rougher-reagent-change",
    unit: 4,
    title: "A reagent change on the roughers",
    document: "Reagent log · Rougher bank 1",
    goal: "Informa un cambio en flotación y separa lo que se midió de lo que aún se supone.",
    headers: ["Time", "Event"],
    rows: [
      ["06:00", "Collector dose 20 g/t; froth stable"],
      ["09:30", "Frother pump replaced"],
      ["10:00", "Froth wet and overflowing; concentrate grade 16% Cu (normal 20%)"],
      ["10:15", "Frother flow from new pump not yet measured"]
    ],
    note: "The collector dose has not changed since 06:00.",
    decisions: [
      {
        prompt: "Which statement is supported by the log?",
        options: ["The new frother pump is overdosing.", "Concentrate grade fell after the frother pump was replaced.", "The collector dose was increased at 09:30."],
        answer: 1,
        why: "El registro muestra el orden de los hechos. Nadie ha medido todavía el caudal de espumante."
      },
      {
        prompt: "Listen to the call. What grade is the control room reporting?",
        audio: "Control room to rougher one. Concentrate grade is down to sixteen percent.",
        transcript: "Concentrate grade is down to sixteen percent.",
        options: ["6%", "16%", "60%"],
        answer: 1,
        why: "Sixteen corresponde a 16. Frente al 20% normal, es una caída de cuatro puntos porcentuales."
      },
      {
        prompt: "What should you ask the reagent operator?",
        options: ["Can you measure the frother flow from the new pump?", "Why is the collector so expensive?", "When will the tailings dam be raised?"],
        answer: 0,
        why: "Pide la medición que falta, sin dar por hecha la causa."
      }
    ],
    sound: "Palabras que empiezan con s + consonante",
    soundTip: "No agregues una e antes de la s. Di stable, no «estable»; slurry, no «eslurry». Alarga un poco la s y pasa directo a la consonante.",
    sounds: ["stable", "slurry", "The froth is stable."],
    pattern: "After y since",
    patternTip: "After ubica un hecho después de otro. Since, con el present perfect, indica desde cuándo una situación sigue igual.",
    patternExample: "Grade fell after the pump was replaced. The collector dose has not changed since 06:00.",
    task: "Informa al metalurgista de turno. Incluye la ley normal y la actual, cuándo empezó el cambio y una petición concreta.",
    model: "Rougher concentrate grade fell from 20% to 16% after the frother pump was replaced at 09:30. The collector dose has not changed since 06:00. Could you measure the frother flow from the new pump?",
    checks: ["Di la ley normal y la actual.", "Relacioné el cambio con la hora del reemplazo.", "Pedí una medición sin afirmar la causa."]
  }
];
