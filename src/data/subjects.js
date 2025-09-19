export const subjects = {
  biologia_molecular_celular: {
    id: 'biologia_molecular_celular',
    title: 'Biología Molecular y Celular',
    description: 'Fundamentos de la célula y sus procesos moleculares',
    color: '#86EFAC',
    icon: '🧬',
    chapters: {
      microscopia: {
        id: 'microscopia',
        title: 'Microscopia y Técnicas de Observación',
        description: 'Herramientas para observar el mundo microscópico',
        topics: [
          {
            id: 'tipos_microscopio',
            title: 'Tipos de Microscopio',
            duration: 15,
            difficulty: 'intermedio'
          },
          {
            id: 'preparacion_muestras',
            title: 'Preparación de Muestras',
            duration: 20,
            difficulty: 'intermedio'
          },
          {
            id: 'microscopia_avanzada',
            title: 'Técnicas Avanzadas de Microscopia',
            duration: 25,
            difficulty: 'avanzado'
          }
        ]
      },
      celula_eucariota: {
        id: 'celula_eucariota',
        title: 'La Célula Eucariota',
        description: 'Estructura y función de las células eucariotas',
        topics: [
          {
            id: 'membrana_plasmatica',
            title: 'Membrana Plasmática',
            duration: 20,
            difficulty: 'intermedio'
          },
          {
            id: 'citoplasma_citoesqueleto',
            title: 'Citoplasma y Citoesqueleto',
            duration: 18,
            difficulty: 'intermedio'
          },
          {
            id: 'transporte_membranas',
            title: 'Transporte a Través de Membranas',
            duration: 22,
            difficulty: 'intermedio'
          }
        ]
      },
      organelas: {
        id: 'organelas',
        title: 'Organelas y Compartimentalización',
        description: 'Organelas especializadas y sus funciones',
        topics: [
          {
            id: 'nucleo',
            title: 'Núcleo',
            duration: 25,
            difficulty: 'intermedio'
          },
          {
            id: 'mitocondrias',
            title: 'Mitocondrias',
            duration: 20,
            difficulty: 'intermedio'
          },
          {
            id: 're_golgi',
            title: 'Retículo Endoplasmático y Aparato de Golgi',
            duration: 30,
            difficulty: 'avanzado'
          }
        ]
      }
    }
  },

  botanica: {
    id: 'botanica',
    title: 'Botánica',
    description: 'Estudio de las plantas y su fisiología',
    color: '#BBF7D0',
    icon: '🌱',
    chapters: {
      anatomia_vegetal: {
        id: 'anatomia_vegetal',
        title: 'Anatomía Vegetal',
        description: 'Estructura de los tejidos vegetales',
        topics: [
          {
            id: 'tejidos_vegetales',
            title: 'Tejidos Vegetales',
            duration: 25,
            difficulty: 'intermedio'
          },
          {
            id: 'sistema_vascular',
            title: 'Sistema Vascular',
            duration: 20,
            difficulty: 'intermedio'
          },
          {
            id: 'crecimiento_desarrollo',
            title: 'Crecimiento y Desarrollo',
            duration: 30,
            difficulty: 'avanzado'
          }
        ]
      },
      fotosintesis: {
        id: 'fotosintesis',
        title: 'Fotosíntesis',
        description: 'Proceso de captación de energía solar',
        topics: [
          {
            id: 'reacciones_luminosas',
            title: 'Reacciones Lumínicas',
            duration: 28,
            difficulty: 'avanzado'
          },
          {
            id: 'ciclo_calvin',
            title: 'Ciclo de Calvin',
            duration: 25,
            difficulty: 'avanzado'
          },
          {
            id: 'factores_limitantes',
            title: 'Factores Limitantes',
            duration: 15,
            difficulty: 'intermedio'
          }
        ]
      }
    }
  },

  biotecnologia: {
    id: 'biotecnologia',
    title: 'Biotecnología',
    description: 'Aplicaciones tecnológicas de sistemas biológicos',
    color: '#A7F3D0',
    icon: '⚗️',
    chapters: {
      ingenieria_genetica: {
        id: 'ingenieria_genetica',
        title: 'Ingeniería Genética',
        description: 'Manipulación del material genético',
        topics: [
          {
            id: 'herramientas_moleculares',
            title: 'Herramientas Moleculares',
            duration: 30,
            difficulty: 'avanzado'
          },
          {
            id: 'clonacion_molecular',
            title: 'Clonación Molecular',
            duration: 25,
            difficulty: 'avanzado'
          },
          {
            id: 'crispr_cas9',
            title: 'CRISPR-Cas9',
            duration: 20,
            difficulty: 'avanzado'
          }
        ]
      },
      biotecnologia_aplicada: {
        id: 'biotecnologia_aplicada',
        title: 'Biotecnología Aplicada',
        description: 'Aplicaciones industriales y médicas',
        topics: [
          {
            id: 'produccion_farmaceuticos',
            title: 'Producción de Fármacos',
            duration: 22,
            difficulty: 'intermedio'
          },
          {
            id: 'organismos_modificados',
            title: 'Organismos Genéticamente Modificados',
            duration: 18,
            difficulty: 'intermedio'
          }
        ]
      }
    }
  },

  inmunologia: {
    id: 'inmunologia',
    title: 'Inmunología',
    description: 'Sistema inmune y respuesta a patógenos',
    color: '#DBEAFE',
    icon: '🛡️',
    chapters: {
      inmunidad_innata: {
        id: 'inmunidad_innata',
        title: 'Inmunidad Innata',
        description: 'Primera línea de defensa del organismo',
        topics: [
          {
            id: 'barreras_fisicas',
            title: 'Barreras Físicas y Químicas',
            duration: 15,
            difficulty: 'basico'
          },
          {
            id: 'celulas_inmunes_innatas',
            title: 'Células del Sistema Inmune Innato',
            duration: 25,
            difficulty: 'intermedio'
          }
        ]
      },
      inmunidad_adaptativa: {
        id: 'inmunidad_adaptativa',
        title: 'Inmunidad Adaptativa',
        description: 'Respuesta inmune específica y con memoria',
        topics: [
          {
            id: 'linfocitos_t',
            title: 'Linfocitos T',
            duration: 30,
            difficulty: 'avanzado'
          },
          {
            id: 'linfocitos_b',
            title: 'Linfocitos B y Anticuerpos',
            duration: 28,
            difficulty: 'avanzado'
          }
        ]
      }
    }
  },

  genetica: {
    id: 'genetica',
    title: 'Genética',
    description: 'Herencia y expresión de la información genética',
    color: '#E0E7FF',
    icon: '🧪',
    chapters: {
      genetica_molecular: {
        id: 'genetica_molecular',
        title: 'Genética Molecular',
        description: 'Mecanismos moleculares de la herencia',
        topics: [
          {
            id: 'replicacion_adn',
            title: 'Replicación del ADN',
            duration: 25,
            difficulty: 'avanzado'
          },
          {
            id: 'transcripcion',
            title: 'Transcripción',
            duration: 20,
            difficulty: 'intermedio'
          },
          {
            id: 'traduccion',
            title: 'Traducción',
            duration: 22,
            difficulty: 'intermedio'
          }
        ]
      }
    }
  },

  bioquimica: {
    id: 'bioquimica',
    title: 'Bioquímica',
    description: 'Procesos químicos de los seres vivos',
    color: '#FEF3C7',
    icon: '⚛️',
    chapters: {
      metabolismo: {
        id: 'metabolismo',
        title: 'Metabolismo',
        description: 'Vías metabólicas y producción de energía',
        topics: [
          {
            id: 'glucolisis',
            title: 'Glucólisis',
            duration: 30,
            difficulty: 'avanzado'
          },
          {
            id: 'ciclo_krebs',
            title: 'Ciclo de Krebs',
            duration: 25,
            difficulty: 'avanzado'
          },
          {
            id: 'cadena_respiratoria',
            title: 'Cadena Respiratoria',
            duration: 28,
            difficulty: 'avanzado'
          }
        ]
      }
    }
  },

  microbiologia: {
    id: 'microbiologia',
    title: 'Microbiología',
    description: 'Estudio de microorganismos',
    color: '#F3E8FF',
    icon: '🦠',
    chapters: {
      bacterias: {
        id: 'bacterias',
        title: 'Bacterias',
        description: 'Estructura y fisiología bacteriana',
        topics: [
          {
            id: 'estructura_bacteriana',
            title: 'Estructura Bacteriana',
            duration: 20,
            difficulty: 'intermedio'
          },
          {
            id: 'metabolismo_bacteriano',
            title: 'Metabolismo Bacteriano',
            duration: 25,
            difficulty: 'intermedio'
          }
        ]
      }
    }
  }
};

// Helper functions
export function getAllTopics() {
  const topics = [];
  Object.values(subjects).forEach(subject => {
    Object.values(subject.chapters).forEach(chapter => {
      chapter.topics.forEach(topic => {
        topics.push({
          ...topic,
          subjectId: subject.id,
          chapterId: chapter.id,
          subjectTitle: subject.title,
          chapterTitle: chapter.title
        });
      });
    });
  });
  return topics;
}

export function getTopicPath(subjectId, chapterId, topicId) {
  const subject = subjects[subjectId];
  if (!subject) return null;
  
  const chapter = subject.chapters[chapterId];
  if (!chapter) return null;
  
  const topic = chapter.topics.find(t => t.id === topicId);
  if (!topic) return null;
  
  return {
    subject,
    chapter,
    topic
  };
}

export function getNextTopic(subjectId, chapterId, topicId) {
  const subject = subjects[subjectId];
  if (!subject) return null;
  
  const chapter = subject.chapters[chapterId];
  if (!chapter) return null;
  
  const currentIndex = chapter.topics.findIndex(t => t.id === topicId);
  if (currentIndex === -1) return null;
  
  // Si hay siguiente tema en el capítulo
  if (currentIndex < chapter.topics.length - 1) {
    return {
      subjectId,
      chapterId,
      topicId: chapter.topics[currentIndex + 1].id
    };
  }
  
  // Buscar siguiente capítulo
  const chapterIds = Object.keys(subject.chapters);
  const chapterIndex = chapterIds.indexOf(chapterId);
  
  if (chapterIndex < chapterIds.length - 1) {
    const nextChapterId = chapterIds[chapterIndex + 1];
    const nextChapter = subject.chapters[nextChapterId];
    return {
      subjectId,
      chapterId: nextChapterId,
      topicId: nextChapter.topics[0].id
    };
  }
  
  return null; // No hay siguiente tema
}