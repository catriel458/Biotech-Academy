// Sample content for topics - this would normally come from a CMS or API
export const sampleContent = {
  'biologia_molecular_celular_microscopia_tipos_microscopio': {
    title: 'Tipos de Microscopio',
    introduction: 'La microscopia es la ventana al mundo celular. Diferentes técnicas nos permiten observar estructuras desde células completas hasta moléculas individuales, cada una con sus propias ventajas y limitaciones.',
    estimated_duration: 15,
    difficulty: 'intermedio',
    sections: [
      {
        subtitle: 'Microscopio Óptico',
        content: `El microscopio óptico utiliza luz visible para formar imágenes magnificadas de las muestras. Su resolución máxima es de aproximadamente 0.2 μm debido al límite de difracción de la luz.

Este tipo de microscopio es el más común en laboratorios de biología básica y permite observar células vivas, lo que es una ventaja significativa para estudiar procesos dinámicos.

Las principales limitaciones incluyen la baja resolución comparada con técnicas más avanzadas y la necesidad de muestras relativamente gruesas para generar suficiente contraste.`,
        key_concepts: [
          'Límite de resolución de 0.2 μm',
          'Utiliza luz visible (400-700 nm)',
          'Permite observación de células vivas',
          'Magnificación típica: 40x a 1000x'
        ],
        interactive_elements: [
          {
            type: 'comparison_slider',
            description: 'Compara la resolución: ojo humano (0.1mm) vs microscopio óptico (0.2μm)'
          },
          {
            type: 'interactive_diagram',
            description: 'Explora los componentes del microscopio óptico'
          }
        ]
      },
      {
        subtitle: 'Microscopio Electrónico',
        content: `El microscopio electrónico utiliza un haz de electrones en lugar de luz para formar imágenes. Esto permite alcanzar resoluciones mucho mayores debido a la menor longitud de onda de los electrones.

Existen dos tipos principales:
- **TEM (Microscopio Electrónico de Transmisión)**: Los electrones atraviesan la muestra, proporcionando resoluciones hasta 0.05 nm
- **SEM (Microscopio Electrónico de Barrido)**: Los electrones rebotan en la superficie, ofreciendo imágenes tridimensionales con resolución de 1-3 nm

La principal desventaja es que las muestras deben estar deshidratadas y en vacío, imposibilitando la observación de procesos vivos.`,
        key_concepts: [
          'Utiliza haz de electrones',
          'TEM: resolución hasta 0.05 nm',
          'SEM: resolución de 1-3 nm',
          'Requiere muestras deshidratadas',
          'No permite observar células vivas'
        ],
        interactive_elements: [
          {
            type: '3d_model',
            description: 'Modelo 3D interactivo de microscopio electrónico'
          },
          {
            type: 'animation',
            description: 'Animación del recorrido de electrones en TEM vs SEM'
          }
        ]
      },
      {
        subtitle: 'Técnicas Especializadas',
        content: `Además de los microscopios básicos, existen técnicas especializadas que han revolucionado la biología celular:

**Microscopia Confocal**: Utiliza láseres para crear imágenes en diferentes planos focales, permitiendo reconstrucciones 3D de células vivas.

**Microscopia de Fluorescencia**: Emplea proteínas fluorescentes o colorantes para marcar estructuras específicas, permitiendo seguir procesos en tiempo real.

**Microscopia de Fuerza Atómica (AFM)**: Puede mapear superficies a resolución atómica sin necesidad de preparación especial de la muestra.

Estas técnicas han abierto nuevas fronteras en la investigación biomédica y biotecnológica.`,
        key_concepts: [
          'Microscopia confocal para reconstrucción 3D',
          'Fluorescencia para marcaje específico',
          'AFM para resolución atómica',
          'Combinación de técnicas para análisis completo'
        ],
        interactive_elements: [
          {
            type: 'simulation',
            description: 'Simulador de microscopia confocal en diferentes planos'
          }
        ]
      }
    ],
    quiz: [
      {
        question: '¿Cuál es el factor limitante principal de la resolución en microscopía óptica?',
        type: 'multiple_choice',
        options: [
          'La calidad de las lentes',
          'La longitud de onda de la luz',
          'La intensidad de la iluminación',
          'El tipo de muestra observada'
        ],
        correct: 1,
        explanation: 'La resolución en microscopía óptica está fundamentalmente limitada por la longitud de onda de la luz visible (~500nm), según el criterio de Rayleigh. Esto establece un límite teórico de resolución de aproximadamente 0.2 μm.',
        difficulty: 'medium'
      },
      {
        question: '¿Qué ventaja principal tiene el microscopio óptico sobre el electrónico para estudios biológicos?',
        type: 'multiple_choice',
        options: [
          'Mayor resolución',
          'Mejor contraste',
          'Permite observar células vivas',
          'Mayor magnificación'
        ],
        correct: 2,
        explanation: 'Aunque el microscopio electrónico tiene mayor resolución, el microscopio óptico permite observar células vivas y procesos dinámicos, lo cual es imposible con microscopia electrónica debido a la necesidad de vacío y deshidratación.',
        difficulty: 'easy'
      },
      {
        question: 'En microscopia electrónica, ¿qué tipo ofrece mejor resolución?',
        type: 'multiple_choice',
        options: [
          'SEM (Microscopio Electrónico de Barrido)',
          'TEM (Microscopio Electrónico de Transmisión)',
          'Ambos tienen la misma resolución',
          'Depende del voltaje utilizado'
        ],
        correct: 1,
        explanation: 'El TEM ofrece mejor resolución (hasta 0.05 nm) porque los electrones atraviesan la muestra, mientras que el SEM tiene resolución de 1-3 nm pero ofrece imágenes tridimensionales de la superficie.',
        difficulty: 'medium'
      }
    ]
  },

  'biologia_molecular_celular_celula_eucariota_membrana_plasmatica': {
    title: 'Membrana Plasmática',
    introduction: 'La membrana plasmática es más que una simple barrera: es un sistema dinámico que controla el flujo de información y materiales entre la célula y su entorno.',
    estimated_duration: 20,
    difficulty: 'intermedio',
    sections: [
      {
        subtitle: 'Modelo de Mosaico Fluido',
        content: `El modelo de mosaico fluido, propuesto por Singer y Nicolson en 1972, describe la membrana como una bicapa lipídica fluida con proteínas integradas que pueden moverse lateralmente.

Esta fluidez es crucial para muchas funciones celulares:
- Permite la inserción y movimiento de proteínas
- Facilita la fusión y fisión de membranas
- Mantiene la integridad estructural bajo diferentes condiciones

La temperatura afecta significativamente la fluidez: temperaturas bajas aumentan la rigidez, mientras que temperaturas altas pueden comprometer la integridad.`,
        key_concepts: [
          'Bicapa lipídica fluida',
          'Proteínas móviles lateralmente',
          'Fluidez dependiente de temperatura',
          'Asimetría transbilayer'
        ],
        interactive_elements: [
          {
            type: 'animation',
            description: 'Animación del movimiento lateral de fosfolípidos y proteínas'
          },
          {
            type: 'interactive_diagram',
            description: 'Explora los componentes del modelo de mosaico fluido'
          }
        ]
      },
      {
        subtitle: 'Composición Molecular',
        content: `La membrana plasmática típica está compuesta por:
- **40% lípidos**: Principalmente fosfolípidos, colesterol y esfingolípidos
- **50% proteínas**: Integrales, periféricas y ancladas a lípidos
- **10% carbohidratos**: Unidos a proteínas (glicoproteínas) o lípidos (glicolípidos)

Esta composición varía según el tipo celular y sus funciones específicas. Por ejemplo, las membranas mitocondriales tienen mayor proporción de proteínas debido a su alta actividad metabólica.`,
        key_concepts: [
          'Composición: 40% lípidos, 50% proteínas, 10% carbohidratos',
          'Variación según tipo celular',
          'Función determina composición',
          'Importancia del colesterol en fluidez'
        ],
        interactive_elements: [
          {
            type: 'interactive_diagram',
            description: 'Diagrama clickeable de componentes moleculares'
          }
        ]
      }
    ],
    quiz: [
      {
        question: '¿Qué característica del modelo de mosaico fluido permite el transporte selectivo?',
        type: 'multiple_choice',
        options: [
          'La fluidez de los lípidos',
          'Las proteínas integrales específicas',
          'Los carbohidratos de superficie',
          'La asimetría de la membrana'
        ],
        correct: 1,
        explanation: 'Las proteínas integrales específicas actúan como canales, transportadores y receptores que proporcionan selectividad al transporte a través de la membrana.',
        difficulty: 'medium'
      }
    ]
  },

  'botanica_fotosintesis_reacciones_luminosas': {
    title: 'Reacciones Lumínicas de la Fotosíntesis',
    introduction: 'Las reacciones lumínicas constituyen la primera etapa de la fotosíntesis, donde la energía solar se convierte en energía química utilizable (ATP y NADPH) en los tilacoides de los cloroplastos.',
    estimated_duration: 28,
    difficulty: 'avanzado',
    sections: [
      {
        subtitle: 'Los Fotosistemas',
        content: `Los fotosistemas son complejos proteicos especializados que capturan y convierten la energía lumínica. Existen dos tipos principales:

**Fotosistema II (PSII)**:
- Centro de reacción P680 (absorbe a 680 nm)
- Oxida agua liberando O2, H+ y electrones
- Genera el gradiente de protones

**Fotosistema I (PSI)**:
- Centro de reacción P700 (absorbe a 700 nm)
- Reduce NADP+ a NADPH
- Recibe electrones del PSII vía cadena transportadora

Estos fotosistemas trabajan en serie en el esquema Z, donde los electrones fluyen desde el agua hasta el NADPH.`,
        key_concepts: [
          'PSII (P680) oxida agua y libera O2',
          'PSI (P700) reduce NADP+ a NADPH',
          'Esquema Z de transporte electrónico',
          'Generación simultánea de ATP y NADPH'
        ],
        interactive_elements: [
          {
            type: 'electron_flow_animation',
            description: 'Animación del flujo de electrones entre fotosistemas'
          },
          {
            type: 'interactive_diagram',
            description: 'Diagrama interactivo del esquema Z'
          }
        ]
      }
    ],
    quiz: [
      {
        question: '¿Cuál es la función principal del Fotosistema II en las reacciones lumínicas?',
        type: 'multiple_choice',
        options: [
          'Reducir NADP+ a NADPH',
          'Oxidar agua liberando oxígeno',
          'Sintetizar ATP directamente',
          'Absorber CO2 del ambiente'
        ],
        correct: 1,
        explanation: 'El Fotosistema II tiene como función principal oxidar moléculas de agua, liberando oxígeno molecular, protones y electrones que inician la cadena de transporte electrónico.',
        difficulty: 'medium'
      }
    ]
  }
};

// Helper function to get content by topic ID
export function getTopicContent(subjectId, chapterId, topicId) {
  const contentId = `${subjectId}_${chapterId}_${topicId}`;
  return sampleContent[contentId] || null;
}