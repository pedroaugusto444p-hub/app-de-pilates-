export interface Notification {
  id: string;
  title: string;
  body: string;
  trigger: string;
  channel: 'push' | 'email' | 'whatsapp';
  time: string;
  type: 'onboarding' | 'engagement' | 'reengagement' | 'celebration' | 'social';
}

export const NOTIFICATION_FLOW_BY_LANG: Record<'pt' | 'es' | 'en', Notification[]> = {
  pt: [
    // ONBOARDING
    {
      id: 'n1',
      title: 'Sua transformação começa agora! 🧱',
      body: 'Bem-vinda ao Desafio Wall Pilates. Toque para ver seu checklist de preparação.',
      trigger: 'Imediato após registro',
      channel: 'push',
      time: 'Imediato',
      type: 'onboarding'
    },
    {
      id: 'n2',
      title: 'A parede te espera! ⏱️',
      body: 'Sua primeira prática de 5 min está pronta. Vamos testar sua postura?',
      trigger: '30 min antes do horário escolhido',
      channel: 'push',
      time: 'Personalizado',
      type: 'onboarding'
    },
    {
      id: 'n3',
      title: 'Amanhã o core desperta... 🔥',
      body: 'Prepare-se: vamos ativar o abdômen profundo na aula 2. Até amanhã!',
      trigger: '20:00 do dia 1',
      channel: 'push',
      time: '20:00',
      type: 'onboarding'
    },
    // ENGAGEMENT
    {
      id: 'n4',
      title: 'Hora do Pilates? 🧘‍♀️',
      body: 'Estamos quase lá. A parede está pronta, e você? Só faltam 15 min.',
      trigger: '30 min antes do treino',
      channel: 'push',
      time: 'Personalizado',
      type: 'engagement'
    },
    {
      id: 'n5',
      title: 'Não deixe o fogo apagar! 🔥',
      body: 'Sua sequência de dias está em risco. 5 minutinhos salvam seu streak!',
      trigger: '2h após horário perdido',
      channel: 'push',
      time: 'Personalizado',
      type: 'engagement'
    },
    {
      id: 'n6',
      title: 'Ranking atualizado! 🏆',
      body: 'Veja sua posição no desafio semanal. Você está chegando ao topo!',
      trigger: 'Segunda-feira de manhã',
      channel: 'whatsapp',
      time: '09:00',
      type: 'social'
    },
    // REENGAGEMENT
    {
      id: 'n7',
      title: 'Sentimos sua falta na parede 🧱',
      body: 'Apenas 5 minutos hoje garantem que seu progresso não pare. Vamos?',
      trigger: '24h sem atividade',
      channel: 'push',
      time: 'Horário habitual',
      type: 'reengagement'
    },
    {
      id: 'n8',
      title: 'Um novo começo te espera 🌿',
      body: 'Esqueça os dias perdidos. O importante é o hoje. Toque para retomar.',
      trigger: '3 dias sem atividade',
      channel: 'push',
      time: '18:00',
      type: 'reengagement'
    },
    {
      id: 'n9',
      title: 'Temos um presente para você 🎁',
      body: 'Você ganhou um guia de respiração extra para te ajudar a voltar ao ritmo.',
      trigger: '7 dias sem atividade',
      channel: 'email',
      time: '10:00',
      type: 'reengagement'
    },
    // CELEBRATION
    {
      id: 'n10',
      title: 'Você já é nível Pro! 🌟',
      body: 'Módulo 1 concluído com sucesso. Sua postura já te agradece!',
      trigger: 'Ao completar Módulo',
      channel: 'push',
      time: 'Imediato',
      type: 'celebration'
    },
    {
      id: 'n11',
      title: 'Sua foto de transformação te espera 📸',
      body: 'Chegamos ao fim dos 21 dias! Vamos registrar esse novo corpo?',
      trigger: 'Ao concluir dia 21',
      channel: 'push',
      time: 'Imediato',
      type: 'celebration'
    }
  ],
  es: [
    // ONBOARDING
    {
      id: 'n1',
      title: '¡Tu transformación comienza ahora! 🧱',
      body: 'Bienvenida al Desafío Wall Pilates. Toca para ver tu checklist de preparación.',
      trigger: 'Inmediato tras el registro',
      channel: 'push',
      time: 'Inmediato',
      type: 'onboarding'
    },
    {
      id: 'n2',
      title: '¡La pared te espera! ⏱️',
      body: 'Tu primera práctica de 5 min está lista. ¿Probamos tu postura?',
      trigger: '30 min antes de la hora elegida',
      channel: 'push',
      time: 'Personalizado',
      type: 'onboarding'
    },
    {
      id: 'n3',
      title: 'Mañana el core despierta... 🔥',
      body: 'Prepárate: activaremos el abdomen profundo en la clase 2. ¡Hasta mañana!',
      trigger: '20:00 del día 1',
      channel: 'push',
      time: '20:00',
      type: 'onboarding'
    },
    // ENGAGEMENT
    {
      id: 'n4',
      title: '¿Hora de Pilates? 🧘‍♀️',
      body: 'Casi listos. La pared está lista, ¿y tú? Solo faltan 15 min.',
      trigger: '30 min antes del entrenamiento',
      channel: 'push',
      time: 'Personalizado',
      type: 'engagement'
    },
    {
      id: 'n5',
      title: '¡No dejes que se apague el fuego! 🔥',
      body: 'Tu racha de días está en riesgo. ¡5 minutitos salvan tu streak!',
      trigger: '2h de retraso',
      channel: 'push',
      time: 'Personalizado',
      type: 'engagement'
    },
    {
      id: 'n6',
      title: '¡Clasificación actualizada! 🏆',
      body: 'Mira tu puesto en el desafío semanal. ¡Estás llegando al primer lugar!',
      trigger: 'Lunes por la mañana',
      channel: 'whatsapp',
      time: '09:00',
      type: 'social'
    },
    // REENGAGEMENT
    {
      id: 'n7',
      title: 'Te extrañamos en la pared 🧱',
      body: 'Solo 5 minutos hoy garantizan que tu progreso no se detenga. ¿Vamos?',
      trigger: '24h de inactividad',
      channel: 'push',
      time: 'Hora habitual',
      type: 'reengagement'
    },
    {
      id: 'n8',
      title: 'Un nuevo comienzo te espera 🌿',
      body: 'Olvida los días perdidos. Lo importante es hoy. Toca para retomar.',
      trigger: '3 días de inactividad',
      channel: 'push',
      time: '18:00',
      type: 'reengagement'
    },
    {
      id: 'n9',
      title: 'Tenemos un regalo para ti 🎁',
      body: 'Has ganado una guía de respiración extra para ayudarte a volver al ritmo.',
      trigger: '7 días de inactividad',
      channel: 'email',
      time: '10:00',
      type: 'reengagement'
    },
    // CELEBRATION
    {
      id: 'n10',
      title: '¡Ya eres nivel Pro! 🌟',
      body: 'Módulo 1 concluido con éxito. ¡Tu postura ya te lo agradece!',
      trigger: 'Al completar Módulo',
      channel: 'push',
      time: 'Inmediato',
      type: 'celebration'
    },
    {
      id: 'n11',
      title: 'Tu foto de transformación te espera 📸',
      body: '¡Llegamos al final de los 21 días! ¿Registramos este nuevo cuerpo?',
      trigger: 'Al concluir día 21',
      channel: 'push',
      time: 'Inmediato',
      type: 'celebration'
    }
  ],
  en: [
    // ONBOARDING
    {
      id: 'n1',
      title: 'Your transformation starts now! 🧱',
      body: 'Welcome to the Wall Pilates Challenge. Tap to view your preparation checklist.',
      trigger: 'Immediate after registration',
      channel: 'push',
      time: 'Immediate',
      type: 'onboarding'
    },
    {
      id: 'n2',
      title: 'The wall is waiting! ⏱️',
      body: 'Your first 5-minute practice is ready. Let\'s test your posture!',
      trigger: '30 mins before chosen time',
      channel: 'push',
      time: 'Custom',
      type: 'onboarding'
    },
    {
      id: 'n3',
      title: 'Tomorrow the core awakens... 🔥',
      body: 'Get ready: we will activate the deep abdomen in lesson 2. See you tomorrow!',
      trigger: '20:00 of day 1',
      channel: 'push',
      time: '20:00',
      type: 'onboarding'
    },
    // ENGAGEMENT
    {
      id: 'n4',
      title: 'Pilates time? 🧘‍♀️',
      body: 'We are almost there. The wall is ready, are you? Only 15 mins left.',
      trigger: '30 mins before workout',
      channel: 'push',
      time: 'Custom',
      type: 'engagement'
    },
    {
      id: 'n5',
      title: 'Keep the fire burning! 🔥',
      body: 'Your streak is at risk. Just 5 minutes will save your momentum!',
      trigger: '2 hours after missed session',
      channel: 'push',
      time: 'Custom',
      type: 'engagement'
    },
    {
      id: 'n6',
      title: 'Rankings updated! 🏆',
      body: 'Check out your standing in the weekly challenge. You are reaching the top!',
      trigger: 'Monday morning',
      channel: 'whatsapp',
      time: '09:00',
      type: 'social'
    },
    // REENGAGEMENT
    {
      id: 'n7',
      title: 'We miss you against the wall 🧱',
      body: 'Just 5 minutes today ensures you do not stall. Shall we?',
      trigger: '24h of inactivity',
      channel: 'push',
      time: 'Usual workout time',
      type: 'reengagement'
    },
    {
      id: 'n8',
      title: 'A new start awaits you 🌿',
      body: 'Forget the missed days. Today is what matters. Tap to resume.',
      trigger: '3 days of inactivity',
      channel: 'push',
      time: '18:00',
      type: 'reengagement'
    },
    {
      id: 'n9',
      title: 'We have a gift for you 🎁',
      body: 'You received an extra breathing guide to help you get back on track.',
      trigger: '7 days of inactivity',
      channel: 'email',
      time: '10:00',
      type: 'reengagement'
    },
    // CELEBRATION
    {
      id: 'n10',
      title: 'You are now a Pro! 🌟',
      body: 'Module 1 completed successfully! Your posture already thanks you.',
      trigger: 'Upon completing Module',
      channel: 'push',
      time: 'Immediate',
      type: 'celebration'
    },
    {
      id: 'n11',
      title: 'Your transformation photo is waiting 📸',
      body: 'We reached the end of the 21 days! Let\'s record your new body.',
      trigger: 'Upon finishing day 21',
      channel: 'push',
      time: 'Immediate',
      type: 'celebration'
    }
  ]
};

// Deprecated alias for backwards compatibility
export const NOTIFICATION_FLOW = NOTIFICATION_FLOW_BY_LANG.pt;
