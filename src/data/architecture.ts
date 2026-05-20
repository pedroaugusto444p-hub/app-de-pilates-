import { LucideIcon, Shield, Dumbbell, Target, Trophy } from 'lucide-react';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  action: string;
  isCompleted: boolean;
  type: 'video' | 'practice';
  videoUrl?: string;
}

export interface Module {
  id: string;
  name: string;
  objective: string;
  lessonCount: number;
  reward: string;
  isLocked: boolean;
  progress: number;
  lessons: Lesson[];
  icon: LucideIcon;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  reward: string;
  duration: string;
  difficulty: string; 
  type: string; 
  isCompleted: boolean;
  points: number;
}

export interface JourneyCheckpoint {
  day: number;
  label: string;
  description: string;
}

export interface Journey {
  initial: string;
  final: string;
  checkpoints: JourneyCheckpoint[];
}

export interface ArchitectureDataset {
  journey: Journey;
  challenges: Challenge[];
  modules: Module[];
}

export const ARCHITECTURE_BY_LANG: Record<'pt' | 'es' | 'en', ArchitectureDataset> = {
  pt: {
    journey: {
      initial: "Nível 0: Desalinhada e sem força abdominal.",
      final: "Mestre de Wall Pilates: Postura elegante e abdômen firme.",
      checkpoints: [
        { day: 1, label: "Primeiro Contato", description: "Sua primeira conexão com a parede." },
        { day: 7, label: "Despertar Abdominal", description: "Sensação real de um abdômen mais plano." },
        { day: 14, label: "Escultura Ativa", description: "Glúteos visivelmente mais firmes." },
        { day: 21, label: "Novo Hábito", description: "Transformação consolidada e permanente." }
      ]
    },
    challenges: [
      {
        id: 'c1',
        name: "Desafio do Vácuo Profundo",
        description: "Realize 3 séries de 30 segundos de vácuo abdominal apoiada na parede.",
        reward: "Insígnia de Ativação Profunda",
        duration: "5 min",
        difficulty: 'fácil',
        type: 'diário',
        isCompleted: false,
        points: 30
      },
      {
        id: 'c2',
        name: "Alinhamento no Trabalho",
        description: "Mantenha a postura correta contra uma cadeira ou parede por 10 min durante o dia.",
        reward: "Selo de Postura Consciente",
        duration: "10 min",
        difficulty: 'fácil',
        type: 'diário',
        isCompleted: false,
        points: 20
      },
      {
        id: 'c3',
        name: "Fim de Semana Ativo",
        description: "Complete 2 rotinas expressas de 5 minutos no Sábado e no Domingo.",
        reward: "Multiplicador de consistência",
        duration: "5 min x2",
        difficulty: 'médio',
        type: 'semanal',
        isCompleted: false,
        points: 150
      },
      {
        id: 'c4',
        name: "Guerreira da Parede",
        description: "Pratique Pilates por 5 dias consecutivos esta semana.",
        reward: "Insígnia de Disciplina de Ferro",
        duration: "7 dias",
        difficulty: 'médio',
        type: 'semanal',
        isCompleted: false,
        points: 250
      },
      {
        id: 'c5',
        name: "Mestre da Transformação",
        description: "Complete 20 aulas dentro de um período de 30 dias.",
        reward: "Certificado de Mestre de Wall Pilates",
        duration: "30 dias",
        difficulty: 'difícil',
        type: 'mensal',
        isCompleted: false,
        points: 600
      },
      {
        id: 'c6',
        name: "Desafio de Boas-vindas",
        description: "Complete todos os temas do Módulo 1 nos primeiros 2 dias.",
        reward: "Insígnia 'Bom Começo'",
        duration: "48h",
        difficulty: 'médio',
        type: 'especial',
        isCompleted: false,
        points: 200
      },
      {
        id: 'c7',
        name: "Flash Core 24h",
        description: "Desafio relâmpago: Faça 3 séries extras de prancha na parede hoje.",
        reward: "Bônus de Energia",
        duration: "24h",
        difficulty: 'difícil',
        type: 'especial',
        isCompleted: false,
        points: 150
      }
    ],
    modules: [
      {
        id: 'm1',
        name: "Boas-vindas e Preparação",
        objective: "Dominar a postura base e preparar o corpo para o desafio.",
        lessonCount: 1,
        reward: "Insígnia Pilar Inicial",
        isLocked: false,
        progress: 0,
        icon: Shield,
        lessons: [
          { id: 'm1-l1', title: "Aula Única: Diagnóstico e Adaptação à Parede", duration: "2 min", action: "Ver vídeo de boas-vindas", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/hF7ugjWX7e8' }
        ]
      },
      {
        id: 'm2',
        name: "Semana 2: Queima e Tonificação",
        objective: "Acelerear a queima de gordura e ativar intensamente os glúteos.",
        lessonCount: 4,
        reward: "Insígnia Escultora de Curvas",
        isLocked: false,
        progress: 0,
        icon: Dumbbell,
        lessons: [
          { id: 'm2-l1', title: "Ativação de Fogo nos Glúteos", duration: "5 min", action: "Série de clamshell lateral", isCompleted: false, type: 'practice', videoUrl: 'https://player.vimeo.com/video/1193659661' },
          { id: 'm2-l2', title: "Parede Abdominal Blindada", duration: "5 min", action: "Circuito de compressão wall-core", isCompleted: false, type: 'video', videoUrl: 'https://player.vimeo.com/video/1193657342' },
          { id: 'm2-l3', title: "O Segredo do Core Estável", duration: "4 min", action: "Prancha na parede (1 min)", isCompleted: false, type: 'practice', videoUrl: 'https://www.youtube.com/embed/CoOAfbkzscY' },
          { id: 'm2-l4', title: "Circuito Queima Intensa", duration: "5 min", action: "Executar sequência dinâmica M2", isCompleted: false, type: 'practice', videoUrl: 'https://www.youtube.com/embed/Dlf1bxE1MP0' }
        ]
      },
      {
        id: 'm3',
        name: "Semana 3: Escultura e Definição",
        objective: "Consolidar a transformação e conquistar autonomia absoluta.",
        lessonCount: 4,
        reward: "Insígnia Mestre da Parede",
        isLocked: false,
        progress: 0,
        icon: Target,
        lessons: [
          { id: 'm3-l1', title: "Postura de Bailarina", duration: "5 min", action: "Extensão torácica assistida", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/0sqp7fVfi8E' },
          { id: 'm3-l2', title: "Escultura Profunda de Coxas", duration: "5 min", action: "Círculos de perna em 45 graus", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/v-ybSNHmXkg' },
          { id: 'm3-l3', title: "Cintura de Ferro 360º", duration: "5 min", action: "Prancha lateral com rotação", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/5GOXudCu9ZI' },
          { id: 'm3-l4', title: "Teste de Autonomia Wall Pilates", duration: "5 min", action: "Executar rotina sem guia visual", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/FDmSlBj3l2g' }
        ]
      },
      {
        id: 'm4',
        name: "Bônus: Resultados e Manutenção",
        objective: "Estratégias para manter os resultados e fazer do Pilates um hábito.",
        lessonCount: 4,
        reward: "Certificado Transformação Permanente",
        isLocked: false,
        progress: 0,
        icon: Trophy,
        lessons: [
          { id: 'm4-l1', title: "Abdômen plano para sempre", duration: "5 min", action: "Mapear rotina de manutenção", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/Pu5pnhliSnQ' },
          { id: 'm4-l2', title: "Alimentação Anti-Flacidez", duration: "5 min", action: "Baixar guia de nutrição funcional", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/dIP9sS9gxx0' },
          { id: 'm4-l3', title: "Hábito Atômico: Pilates na rotina", duration: "3 min", action: "Programar treinos da próxima semana", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/eq9N-1TqFok' },
          { id: 'm4-l4', title: "O Grande Final: Registro de Sucesso", duration: "4 min", action: "Tirar fotos de depois do desafio", isCompleted: false, type: 'practice' }
        ]
      }
    ]
  },
  es: {
    journey: {
      initial: "Nivel 0: Desalineada y sin fuerza abdominal.",
      final: "Maestra de Wall Pilates: Postura elegante y abdomen firme.",
      checkpoints: [
        { day: 1, label: "Primer Contacto", description: "Tu primera conexión con la pared." },
        { day: 7, label: "Despertar Abdominal", description: "Sensación real de un abdomen más plano." },
        { day: 14, label: "Escultura Activa", description: "Glúteos visiblemente más firmes." },
        { day: 21, label: "Nuevo Hábito", description: "Transformación consolidada y permanente." }
      ]
    },
    challenges: [
      {
        id: 'c1',
        name: "Desafío de Vacío Profundo",
        description: "Realiza 3 series de 30 segundos de vacío abdominal apoyada en la pared.",
        reward: "Insignia de Activación Profunda",
        duration: "5 min",
        difficulty: 'fácil',
        type: 'diario',
        isCompleted: false,
        points: 30
      },
      {
        id: 'c2',
        name: "Alineación en el Trabajo",
        description: "Mantén la postura correcta contra una silla o pared por 10 min durante el día.",
        reward: "Sello de Postura Consciente",
        duration: "10 min",
        difficulty: 'fácil',
        type: 'diario',
        isCompleted: false,
        points: 20
      },
      {
        id: 'c3',
        name: "Fin de Semana Activo",
        description: "Completa 2 rutinas expresas de 5 minutos el Sábado y el Domingo.",
        reward: "Multiplicador de consistencia",
        duration: "5 min x2",
        difficulty: 'medio',
        type: 'semanal',
        isCompleted: false,
        points: 150
      },
      {
        id: 'c4',
        name: "Guerrera de la Pared",
        description: "Practica Pilates por 5 días consecutivos esta semana.",
        reward: "Insignia de Disciplina de Hierro",
        duration: "7 días",
        difficulty: 'medio',
        type: 'semanal',
        isCompleted: false,
        points: 250
      },
      {
        id: 'c5',
        name: "Maestra de la Transformación",
        description: "Completa 20 clases en un período de 30 días.",
        reward: "Certificado de Maestra de Wall Pilates",
        duration: "30 días",
        difficulty: 'difícil',
        type: 'mensual',
        isCompleted: false,
        points: 600
      },
      {
        id: 'c6',
        name: "Desafío de Bienvenida",
        description: "Completa todos los temas del Módulo 1 en los primeros 2 días.",
        reward: "Insignia 'Buen Comienzo'",
        duration: "48h",
        difficulty: 'medio',
        type: 'especial',
        isCompleted: false,
        points: 200
      },
      {
        id: 'c7',
        name: "Flash Core 24h",
        description: "Desafío relámpago: Haz 3 series extras de planchas en la pared hoy.",
        reward: "Bono de Energía",
        duration: "24h",
        difficulty: 'difícil',
        type: 'especial',
        isCompleted: false,
        points: 150
      }
    ],
    modules: [
      {
        id: 'm1',
        name: "Bienvenida y Preparación",
        objective: "Dominar la postura básica y preparar el cuerpo para el desafío.",
        lessonCount: 1,
        reward: "Insignia Pilar Inicial",
        isLocked: false,
        progress: 0,
        icon: Shield,
        lessons: [
          { id: 'm1-l1', title: "Aula Única: Diagnóstico y Adaptación a la Pared", duration: "2 min", action: "Ver video de bienvenida", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/hF7ugjWX7e8' }
        ]
      },
      {
        id: 'm2',
        name: "Semana 2: Quema y Tonificación",
        objective: "Acelerar la quema de grasa y activar intensamente los glúteos.",
        lessonCount: 4,
        reward: "Insignia Escultora de Curvas",
        isLocked: false,
        progress: 0,
        icon: Dumbbell,
        lessons: [
          { id: 'm2-l1', title: "Activación de Fuego en Glúteos", duration: "5 min", action: "Serie de clamshell lateral", isCompleted: false, type: 'practice', videoUrl: 'https://player.vimeo.com/video/1193659661' },
          { id: 'm2-l2', title: "Pared Abdominal Blindada", duration: "5 min", action: "Circuito de compresión wall-core", isCompleted: false, type: 'video', videoUrl: 'https://player.vimeo.com/video/1193657342' },
          { id: 'm2-l3', title: "El Secreto del Core Estable", duration: "4 min", action: "Plancha en la pared (1 min)", isCompleted: false, type: 'practice', videoUrl: 'https://www.youtube.com/embed/CoOAfbkzscY' },
          { id: 'm2-l4', title: "Circuito Quema Intensa", duration: "5 min", action: "Ejecutar secuencia dinámica M2", isCompleted: false, type: 'practice', videoUrl: 'https://www.youtube.com/embed/Dlf1bxE1MP0' }
        ]
      },
      {
        id: 'm3',
        name: "Semana 3: Escultura y Definición",
        objective: "Consolidar la transformación y conquistar una autonomía absoluta.",
        lessonCount: 4,
        reward: "Insignia Maestra de la Pared",
        isLocked: false,
        progress: 0,
        icon: Target,
        lessons: [
          { id: 'm3-l1', title: "Postura de Bailarina", duration: "5 min", action: "Extensión torácica asistida", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/0sqp7fVfi8E' },
          { id: 'm3-l2', title: "Escultura Profunda de Muslos", duration: "5 min", action: "Círculos de pierna en 45 grados", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/v-ybSNHmXkg' },
          { id: 'm3-l3', title: "Cintura de Hierro 360º", duration: "5 min", action: "Plancha lateral con rotación", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/5GOXudCu9ZI' },
          { id: 'm3-l4', title: "Prueba de Autonomía Wall Pilates", duration: "5 min", action: "Ejecutar rutina sin guía visual", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/FDmSlBj3l2g' }
        ]
      },
      {
        id: 'm4',
        name: "Bono: Resultados y Mantenimiento",
        objective: "Estrategias para mantener los resultados y hacer del Pilates un hábito.",
        lessonCount: 4,
        reward: "Certificado Transformación Permanente",
        isLocked: false,
        progress: 0,
        icon: Trophy,
        lessons: [
          { id: 'm4-l1', title: "Abdomen plano para siempre", duration: "5 min", action: "Trazar rutina de mantenimiento", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/Pu5pnhliSnQ' },
          { id: 'm4-l2', title: "Alimentación Anti-Flacidez", duration: "5 min", action: "Descargar guía de nutrición funcional", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/dIP9sS9gxx0' },
          { id: 'm4-l3', title: "Hábito Atómico: Pilates en tu rutina", duration: "3 min", action: "Programar entrenamientos de la semana", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/eq9N-1TqFok' },
          { id: 'm4-l4', title: "El Gran Final: Registro de Éxito", duration: "4 min", action: "Tomar fotos de después del desafío", isCompleted: false, type: 'practice' }
        ]
      }
    ]
  },
  en: {
    journey: {
      initial: "Level 0: Misaligned and without core strength.",
      final: "Wall Pilates Master: Elegant posture and firm core.",
      checkpoints: [
        { day: 1, label: "First Contact", description: "Your first connection with the wall." },
        { day: 7, label: "Core Awakening", description: "Real sensation of a flatter stomach." },
        { day: 14, label: "Active Sculpting", description: "Visibly firmer glutes." },
        { day: 21, label: "New Habit", description: "Consolidated and permanent transformation." }
      ]
    },
    challenges: [
      {
        id: 'c1',
        name: "Deep Vacuum Challenge",
        description: "Perform 3 sets of 30 seconds of stomach vacuum leaning against the wall.",
        reward: "Deep Activation Badge",
        duration: "5 min",
        difficulty: 'easy',
        type: 'daily',
        isCompleted: false,
        points: 30
      },
      {
        id: 'c2',
        name: "Postural Alignment at Work",
        description: "Maintain correct posture against a chair or wall for 10 min during the day.",
        reward: "Conscious Posture Seal",
        duration: "10 min",
        difficulty: 'easy',
        type: 'daily',
        isCompleted: false,
        points: 20
      },
      {
        id: 'c3',
        name: "Active Weekend Boost",
        description: "Complete 2 express 5-minute routines on Saturday and Sunday.",
        reward: "Consistency Multiplier",
        duration: "5 min x2",
        difficulty: 'medium',
        type: 'weekly',
        isCompleted: false,
        points: 150
      },
      {
        id: 'c4',
        name: "Wall Warrior Streak",
        description: "Practice Pilates for 5 consecutive days this week.",
        reward: "Iron Discipline Badge",
        duration: "7 days",
        difficulty: 'medium',
        type: 'weekly',
        isCompleted: false,
        points: 250
      },
      {
        id: 'c5',
        name: "Master of Transformation",
        description: "Complete 20 classes within a 30-day period.",
        reward: "Wall Pilates Master Certificate",
        duration: "30 days",
        difficulty: 'hard',
        type: 'monthly',
        isCompleted: false,
        points: 600
      },
      {
        id: 'c6',
        name: "Welcome Challenge",
        description: "Complete all topics in Module 1 within the first 2 days.",
        reward: "'Good Start' Badge",
        duration: "48h",
        difficulty: 'medium',
        type: 'special',
        isCompleted: false,
        points: 200
      },
      {
        id: 'c7',
        name: "Flash Core 24h Rally",
        description: "Flash challenge: Do 3 extra sets of wall planks today.",
        reward: "Energy Bonus",
        duration: "24h",
        difficulty: 'hard',
        type: 'special',
        isCompleted: false,
        points: 150
      }
    ],
    modules: [
      {
        id: 'm1',
        name: "Welcome and Preparation",
        objective: "Master basic posture and prepare your body for the challenge.",
        lessonCount: 1,
        reward: "Initial Pillar Badge",
        isLocked: false,
        progress: 0,
        icon: Shield,
        lessons: [
          { id: 'm1-l1', title: "Single Class: Diagnosis and Wall Adaptation", duration: "2 min", action: "Watch welcome video", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/hF7ugjWX7e8' }
        ]
      },
      {
        id: 'm2',
        name: "Week 2: Burn and Tone",
        objective: "Accelerate fat burn and intensely activate your glutes.",
        lessonCount: 4,
        reward: "Curve Sculptor Badge",
        isLocked: false,
        progress: 0,
        icon: Dumbbell,
        lessons: [
          { id: 'm2-l1', title: "Glute Fire Activation", duration: "5 min", action: "Side clamshell series", isCompleted: false, type: 'practice', videoUrl: 'https://player.vimeo.com/video/1193659661' },
          { id: 'm2-l2', title: "Armored Abdominal Wall", duration: "5 min", action: "Wall-core compression circuit", isCompleted: false, type: 'video', videoUrl: 'https://player.vimeo.com/video/1193657342' },
          { id: 'm2-l3', title: "The Secret to a Stable Core", duration: "4 min", action: "Wall plank (1 min)", isCompleted: false, type: 'practice', videoUrl: 'https://www.youtube.com/embed/CoOAfbkzscY' },
          { id: 'm2-l4', title: "Intense Burn Circuit", duration: "5 min", action: "Perform dynamic M2 sequence", isCompleted: false, type: 'practice', videoUrl: 'https://www.youtube.com/embed/Dlf1bxE1MP0' }
        ]
      },
      {
        id: 'm3',
        name: "Week 3: Sculpt and Define",
        objective: "Consolidate your transformation and gain complete autonomy.",
        lessonCount: 4,
        reward: "Wall Master Badge",
        isLocked: false,
        progress: 0,
        icon: Target,
        lessons: [
          { id: 'm3-l1', title: "Ballerina Posture", duration: "5 min", action: "Assisted thoracic extension", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/0sqp7fVfi8E' },
          { id: 'm3-l2', title: "Deep Thigh Sculpting", duration: "5 min", action: "Leg circles at 45 degrees", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/v-ybSNHmXkg' },
          { id: 'm3-l3', title: "360º Iron Waistline", duration: "5 min", action: "Side planks with rotation", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/5GOXudCu9ZI' },
          { id: 'm3-l4', title: "Wall Pilates Autonomy Test", duration: "5 min", action: "Perform routine without visual guide", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/FDmSlBj3l2g' }
        ]
      },
      {
        id: 'm4',
        name: "Bonus: Results and Maintenance",
        objective: "Estratégias to maintain results and make Pilates a lasting habit.",
        lessonCount: 4,
        reward: "Permanent Transformation Certificate",
        isLocked: false,
        progress: 0,
        icon: Trophy,
        lessons: [
          { id: 'm4-l1', title: "Flat Abs Forever", duration: "5 min", action: "Map maintenance routine", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/Pu5pnhliSnQ' },
          { id: 'm4-l2', title: "Anti-Flaccidity Nutrition", duration: "5 min", action: "Download functional nutrition guide", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/dIP9sS9gxx0' },
          { id: 'm4-l3', title: "Atomic Habit: Pilates in your routine", duration: "3 min", action: "Schedule workouts for next week", isCompleted: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/eq9N-1TqFok' },
          { id: 'm4-l4', title: "The Grand Finale: Success Log", duration: "4 min", action: "Take after photos of challenge", isCompleted: false, type: 'practice' }
        ]
      }
    ]
  }
};

// Deprecated alias for backwards compatibility
export const ACCOUNTS_ARCHITECTURE = ARCHITECTURE_BY_LANG.pt;
