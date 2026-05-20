export interface OnboardingScreen {
  id: string;
  title: string;
  subtitle?: string;
  copy?: string;
  bullets?: string[];
  buttonText: string;
  type: 'welcome' | 'promise' | 'steps' | 'quiz' | 'commitment' | 'micro-lesson' | 'next-step';
  imageHint?: string;
  options?: string[];
}

export const ONBOARDING_CONTENT_BY_LANG: Record<'pt' | 'es' | 'en', OnboardingScreen[]> = {
  pt: [
    {
      id: 'o1',
      title: 'Seu novo corpo começa em uma parede',
      subtitle: 'Transforme sua postura e tonifique abdômen e glúteos sem sair de casa.',
      buttonText: 'Quero começar meu desafio',
      type: 'welcome',
      imageHint: 'Mulher real praticando contra a parede (vibe leve e profissional)'
    },
    {
      id: 'o2',
      title: 'O que você vai conquistar em 21 dias',
      bullets: [
        'Abdômen visivelmente mais firme e plano',
        'Glúteos tonificados e levantados',
        'Postura elegante de bailarina (adeus dores!)'
      ],
      buttonText: 'É exatamente o que eu preciso',
      type: 'promise',
      imageHint: 'Gráfico minimalista de evolução postural'
    },
    {
      id: 'o3',
      title: 'Como funciona o Desafio',
      copy: 'Apenas 15 minutos por dia. Sem impacto nos joelhos. Você só precisa de uma parede e do seu compromisso diário.',
      buttonText: 'Entendido, vamos lá!',
      type: 'steps'
    },
    {
      id: 'o4',
      title: 'Foco na sua necessidade',
      copy: 'Para personalizar seus treinos, qual área mais te incomoda hoje?',
      options: ['Flacidez abdominal', 'Glúteos sem firmeza', 'Postura curvada/dores'],
      buttonText: 'Continuar',
      type: 'quiz'
    },
    {
      id: 'o5',
      title: 'Pacto de Consistência',
      copy: 'A constância traz o resultado. Como será sua rotina de 15 minutos?',
      options: [
        '3x por semana (Ritmo Gradual)',
        '5x por semana (Ritmo Ativo)',
        'Todos os dias (Transformação Radical)'
      ],
      buttonText: 'Selar meu pacto',
      type: 'commitment'
    },
    {
      id: 'o6',
      title: 'Sua primeira vitória (2 min)',
      subtitle: 'Apoie-se na parede agora. Calcanhares afastados 10cm, ombros relaxados e respire fundo...',
      copy: 'Sinta sua coluna alongar enquanto seu abdômen se ativa. Viu? Você já começou.',
      buttonText: 'Pronto!',
      type: 'micro-lesson'
    },
    {
      id: 'o7',
      title: 'Sua jornada está pronta!',
      copy: 'Personalizamos os próximos 21 dias para seu nível inicial. Sua melhor versão te espera após o botão.',
      buttonText: 'Ver meu primeiro treinamento',
      type: 'next-step'
    }
  ],
  es: [
    {
      id: 'o1',
      title: 'Tu nuevo cuerpo empieza en una pared',
      subtitle: 'Transforma tu postura y tonifica abdomen y glúteos sin salir de casa.',
      buttonText: 'Quiero empezar mi desafío',
      type: 'welcome',
      imageHint: 'Mujer real practicando contra la pared (vibe ligera y profesional)'
    },
    {
      id: 'o2',
      title: 'Lo que vas a lograr en 21 días',
      bullets: [
        'Abdomen visiblemente más firme y plano',
        'Glúteos tonificados y levantados',
        'Postura elegante de bailarina (¡adiós dolores!)'
      ],
      buttonText: 'Es exactamente lo que necesito',
      type: 'promise',
      imageHint: 'Gráfico minimalista de evolución postural'
    },
    {
      id: 'o3',
      title: 'Cómo funciona el Desafío',
      copy: 'Solo 15 minutos al día. Sin impacto en las rodillas. Solo necesitas una pared y tu compromiso diario.',
      buttonText: 'Entendido, ¡vamos!',
      type: 'steps'
    },
    {
      id: 'o4',
      title: 'Enfoque en tu necesidad',
      copy: 'Para personalizar tus entrenamientos, ¿qué área te molesta más hoy?',
      options: ['Flacidez abdominal', 'Glúteos sin firmeza', 'Postura encorvada/dolores'],
      buttonText: 'Continuar',
      type: 'quiz'
    },
    {
      id: 'o5',
      title: 'Pacto de Consistencia',
      copy: 'La constancia trae los resultados. ¿Cómo será tu rutina de 15 minutos?',
      options: [
        '3 veces por semana (Ritmo Gradual)',
        '5 veces por semana (Ritmo Activo)',
        'Todos los días (Transformación Radical)'
      ],
      buttonText: 'Sellar mi pacto',
      type: 'commitment'
    },
    {
      id: 'o6',
      title: 'Tu primera victoria (2 min)',
      subtitle: 'Apóyate en la pared ahora. Talones separados 10cm, hombros relajados y respira hondo...',
      copy: 'Siente cómo se alarga tu columna mientras se activa tu abdomen. ¿Ves? Ya has comenzado.',
      buttonText: '¡Listo!',
      type: 'micro-lesson'
    },
    {
      id: 'o7',
      title: '¡Tu viaje está listo!',
      copy: 'Hemos personalizado los próximos 21 días para tu nivel inicial. Tu mejor versión te espera tras el botón.',
      buttonText: 'Ver mi primer entrenamiento',
      type: 'next-step'
    }
  ],
  en: [
    {
      id: 'o1',
      title: 'Your new body starts against a wall',
      subtitle: 'Transform your posture and tone your core and glutes without leaving home.',
      buttonText: 'I want to start my challenge',
      type: 'welcome',
      imageHint: 'Real woman practicing against the wall (light and professional vibe)'
    },
    {
      id: 'o2',
      title: 'What you will achieve in 21 days',
      bullets: [
        'Visibly firmer and flatter abdomen',
        'Toned and lifted glutes',
        'Elegant ballerina posture (goodbye pain!)'
      ],
      buttonText: 'That is exactly what I need',
      type: 'promise',
      imageHint: 'Minimalist posture evolution graph'
    },
    {
      id: 'o3',
      title: 'How the Challenge works',
      copy: 'Just 15 minutes a day. Low knee impact. All you need is a wall and your daily commitment.',
      buttonText: 'Understood, let\'s go!',
      type: 'steps'
    },
    {
      id: 'o4',
      title: 'Focus on your need',
      copy: 'To personalize your workouts, which area bothers you the most today?',
      options: ['Abdominal flaccidity', 'Unfirm glutes', 'Slouched posture/pain'],
      buttonText: 'Continue',
      type: 'quiz'
    },
    {
      id: 'o5',
      title: 'Consistency Pact',
      copy: 'Consistency brings results. What will your 15-minute routine look like?',
      options: [
        '3x a week (Gradual Pace)',
        '5x a week (Active Pace)',
        'Every day (Radical Transformation)'
      ],
      buttonText: 'Seal my pact',
      type: 'commitment'
    },
    {
      id: 'o6',
      title: 'Your first victory (2 min)',
      subtitle: 'Lean against the wall now. Heels 10cm away, shoulders relaxed, and take a deep breath...',
      copy: 'Feel your spine lengthen as your core activates. See? You have already started.',
      buttonText: 'Ready!',
      type: 'micro-lesson'
    },
    {
      id: 'o7',
      title: 'Your journey is ready!',
      copy: 'We customized the next 21 days for your starting level. Your best version awaits you past this button.',
      buttonText: 'View my first workout',
      type: 'next-step'
    }
  ]
};

// Deprecated alias for backwards compatibility
export const ONBOARDING_CONTENT = ONBOARDING_CONTENT_BY_LANG.pt;
