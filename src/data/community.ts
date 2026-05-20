import { LucideIcon, MessageSquare, Users, Award, Shield, Heart } from 'lucide-react';

export interface CommunityTopic {
  id: string;
  title: string;
  description: string;
  postCount: number;
  icon: LucideIcon;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  content: string;
  likes: number;
  comments: number;
  time: string;
  tag?: string;
}

export interface GroupChallenge {
  id: string;
  name: string;
  objective: string;
  participants: number;
  progress: number;
  reward: string;
}

export interface CommunityDataset {
  rules: string[];
  topics: CommunityTopic[];
  feed: CommunityPost[];
  groupChallenges: GroupChallenge[];
}

export const COMMUNITY_BY_LANG: Record<'pt' | 'es' | 'en', CommunityDataset> = {
  pt: {
    rules: [
      "Respeite o ritmo de cada uma: Sem julgamentos sobre o progresso.",
      "Foco em Wall Pilates: Mantenha as conversas dentro do tema de saúde e bem-estar.",
      "Apoio mútuo: Comente e incentive as fotos de progresso das suas colegas."
    ],
    topics: [
      { id: 't1', title: 'Minha Evolução', description: 'Espaço para fotos de antes e depois e conquistas.', postCount: 1240, icon: Award },
      { id: 't2', title: 'Dúvidas Técnicas', description: 'Perguntas sobre postura e biomecânica.', postCount: 850, icon: Shield },
      { id: 't3', title: 'Diário de Treino', description: 'Conte-nos como foi seu desafio de 15 min hoje.', postCount: 3200, icon: MessageSquare },
      { id: 't4', title: 'Receitas & Nutrição', description: 'Dicas de alimentação para potenciar resultados.', postCount: 560, icon: Heart }
    ],
    feed: [
      {
        id: 'p1',
        author: 'Juliana Silva',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana',
        content: 'Meninas, hoje foi o dia 7 e FINALMENTE senti o abdômen queimando da forma correta! A dica de respiração do Módulo 1 mudou tudo.',
        likes: 42,
        comments: 12,
        time: 'há 2h',
        tag: 'Evolução'
      },
      {
        id: 'p2',
        author: 'Mariana Costa',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mariana',
        content: 'Alguém mais tem dificuldade na prancha lateral do Módulo 2? Alguma dica para não escorregar?',
        likes: 15,
        comments: 8,
        time: 'há 5h',
        tag: 'Dúvida'
      }
    ],
    groupChallenges: [
      {
        id: 'gc1',
        name: 'Batalha dos 1.000 Abdominais',
        objective: 'Coletivamente, o grupo deve somar 1.000 repetições.',
        participants: 45,
        progress: 65,
        reward: 'Insígnia Coletiva de Bronze'
      }
    ]
  },
  es: {
    rules: [
      "Respeta el ritmo de cada una: Sin juicios sobre el progreso.",
      "Enfoque en Wall Pilates: Mantén las conversaciones dentro del tema de salud y bienestar.",
      "Apoyo mutuo: Comenta y motiva a tus compañeras en sus fotos de progreso."
    ],
    topics: [
      { id: 't1', title: 'Mi Evolución', description: 'Espacio para fotos de antes y después y logros.', postCount: 1240, icon: Award },
      { id: 't2', title: 'Dudas Técnicas', description: 'Preguntas sobre postura y biomecánica.', postCount: 850, icon: Shield },
      { id: 't3', title: 'Diario de Entrenamiento', description: 'Cuéntanos cómo te fue en tu desafío de 15 min hoy.', postCount: 3200, icon: MessageSquare },
      { id: 't4', title: 'Recetas y Nutrición', description: 'Consejos de alimentación para potenciar resultados.', postCount: 560, icon: Heart }
    ],
    feed: [
      {
        id: 'p1',
        author: 'Juliana Silva',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana',
        content: '¡Chicas, hoy fue el día 7 y FINALMENTE sentí el abdomen quemando de la forma correcta! El consejo de respiración del Módulo 1 lo cambió todo.',
        likes: 42,
        comments: 12,
        time: 'hace 2h',
        tag: 'Evolución'
      },
      {
        id: 'p2',
        author: 'Mariana Costa',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mariana',
        content: '¿Alguien más tiene dificultad en la plancha lateral del Módulo 2? ¿Algún consejo para no resbalar?',
        likes: 15,
        comments: 8,
        time: 'hace 5h',
        tag: 'Duda'
      }
    ],
    groupChallenges: [
      {
        id: 'gc1',
        name: 'Batalla de los 1,000 Abdominales',
        objective: 'Colectivamente, el grupo debe sumar 1,000 repeticiones.',
        participants: 45,
        progress: 65,
        reward: 'Insignia Colectiva de Bronce'
      }
    ]
  },
  en: {
    rules: [
      "Respect everyone's pace: No judgment about progress.",
      "Focus on Wall Pilates: Keep conversations centered on health and wellness.",
      "Mutual support: Comment and encourage your peers on their progress photos."
    ],
    topics: [
      { id: 't1', title: 'My Evolution', description: 'Space for before and after photos and achievements.', postCount: 1240, icon: Award },
      { id: 't2', title: 'Technical Questions', description: 'Questions about posture and biomechanics.', postCount: 850, icon: Shield },
      { id: 't3', title: 'Workout Diary', description: 'Tell us how your 15 min challenge went today.', postCount: 3200, icon: MessageSquare },
      { id: 't5', title: 'Recipes & Nutrition', description: 'Dietary tips to boost your results.', postCount: 560, icon: Heart }
    ],
    feed: [
      {
        id: 'p1',
        author: 'Juliana Silva',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana',
        content: 'Girls, today was day 7 and I FINALLY felt my core burning the right way! The module 1 breathing tip changed everything.',
        likes: 42,
        comments: 12,
        time: '2h ago',
        tag: 'Evolution'
      },
      {
        id: 'p2',
        author: 'Mariana Costa',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mariana',
        content: 'Anyone else struggling with the side plank in Module 2? Any tips to avoid slipping?',
        likes: 15,
        comments: 8,
        time: '5h ago',
        tag: 'Question'
      }
    ],
    groupChallenges: [
      {
        id: 'gc1',
        name: 'Battle of 1,000 Crunches',
        objective: 'Collectively, the group must complete 1,000 total reps.',
        participants: 45,
        progress: 65,
        reward: 'Collective Bronze Badge'
      }
    ]
  }
};

// Deprecated alias for backwards compatibility
export const COMMUNITY_ARCHITECTURE = COMMUNITY_BY_LANG.pt;
