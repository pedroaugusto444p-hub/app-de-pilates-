/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Lock, 
  Play, 
  CheckCircle2, 
  ArrowLeft, 
  ChevronRight, 
  Star,
  Users,
  Compass,
  Award,
  Zap,
  Target,
  Flame,
  Calendar,
  Clock,
  Layout,
  MessageSquare,
  Bell,
  Heart,
  Plus,
  XCircle,
  Download
} from 'lucide-react';
import { ARCHITECTURE_BY_LANG, Module, Lesson, Challenge } from './data/architecture';
import { NOTIFICATION_FLOW_BY_LANG, Notification as AppNotification } from './data/notifications';
import { COMMUNITY_BY_LANG } from './data/community';
import { ONBOARDING_CONTENT_BY_LANG, OnboardingScreen } from './data/onboarding';

type Lang = 'pt' | 'es' | 'en';

const UI_TRANSLATIONS: Record<Lang, Record<string, string>> = {
  pt: {
    subtitle: "Sua melhor postura.",
    challengeTitle: "Desafios de Abdominais",
    powerInCore: "Poder no Core",
    acceptChallenge: "Aceito o Desafio!",
    congratsTitle: "Conquista Desbloqueada!",
    congratsBody: "Você completou um marco importante na sua trajetória de transformação.",
    rewardLabel: "Recompensa",
    pointsAdded: "Pontos e Insígnia Adicionados!",
    ptsSuffix: "PTS",
    tabJourney: "Trajetória",
    tabChallenges: "Desafios",
    tabStrategy: "Estratégia",
    tabCommunity: "Comunidade",
    startNowTitle: "Comece Agora",
    startNowBody: "Sua primeira sessão leva menos de 5 minutos. Vamos testar sua postura?",
    startFirstLesson: "Iniciar 1ª Aula",
    transformationModules: "Módulos de Transformação",
    challengesSystem: "Sistema de Desafios",
    challengesRules: "Regras dos Desafios",
    rulesDailyResets: "Resets Diários:",
    rulesDailyBody: " As tarefas diárias resetam às 00:00. Complete-as para não perder sua sequência!",
    rulesWeeklyCycle: "Ciclo Semanal:",
    rulesWeeklyBody: " Novos grandes desafios toda Segunda-feira. Acumule vitórias para subir de Nível.",
    rulesDynamicDifficulty: "Dificuldade Dinâmica:",
    rulesDynamicBody: " Seus desafios evoluem com você. Quanto mais vitórias, mais intensos serão os objetivos.",
    viewAbChallenges: "Ver Desafios de Abdominais",
    communityChannels: "Canais da Comunidade",
    socialFeed: "Feed Social",
    newPostButton: "+ Nova Publicação",
    groupChallengeLabel: "Desafio em Grupo",
    collectiveProgress: "Progresso Coletivo",
    joinGroupChallenge: "Participar",
    notificationsFlow: "Fluxo de Notificações",
    engagementRules: "Regras de Engajamento",
    rule1: "Máximo de 2 notificações por dia para evitar fadiga.",
    rule2: "Tom conversacional e empoderador (estilo companheira de treino).",
    rule3: "Personalização baseada no horário habitual de treino do usuário.",
    journey21Days: "Sua Trajetória de 21 Dias",
    communityLabel: "Comunidade",
    communitySubtitle: "Junte-se a 4.2k alunos que estão transformando seu corpo agora.",
    markCompleted: "Marcar como Completada",
    lessonObjective: "Objetivo da Aula",
    biomechanicsTip: "Dica de Biomecânica",
    biomechanicsTipBody: "Mantenha os calcanhares a 10cm da parede.",
    muscleFocus: "Foco Muscular",
    muscleFocusBody: "Ativação profunda do transverso abdominal.",
    firstVictoryAwaits: "Sua \"Primeira Vitória\" te espera.",
    completedBtn: "Aula Concluída!",
    actionCompleted: "Ação realizada!",
    microLessonTip: "Dica: Aperte o abdômen como se fosse levar o umbigo até a parede.",
    selectLang: "Idioma:",
    notifLabel: "Gatilho:",
    postTimePrefix: "há d", 
    rewardText: "Recompensa:",
    videoType: "Vídeo",
    practiceType: "Prática",
    completedStatus: "Concluída!",
    actionRequired: "Ação requerida:",
    installBtn: "Instalar App",
    installTitle: "Reto Wall Pilates no seu Celular!",
    installDesc: "Adicione à tela inicial para treinar offline e receber lembretes diários."
  },
  es: {
    subtitle: "Tu mejor postura.",
    challengeTitle: "Desafíos de Abdominales",
    powerInCore: "Poder en el Core",
    acceptChallenge: "¡Acepto el Desafío!",
    congratsTitle: "¡Logro Desbloqueado!",
    congratsBody: "Has completado un hito importante en tu camino de transformación.",
    rewardLabel: "Recompensa",
    pointsAdded: "¡Puntos e Insignia Añadidos!",
    ptsSuffix: "PTS",
    tabJourney: "Trayectoria",
    tabChallenges: "Desafíos",
    tabStrategy: "Estrategia",
    tabCommunity: "Comunidad",
    startNowTitle: "Empieza Ahora",
    startNowBody: "Tu primera sesión dura menos de 5 minutos. ¿Probamos tu postura?",
    startFirstLesson: "Iniciar 1ª Clase",
    transformationModules: "Módulos de Transformación",
    challengesSystem: "Sistema de Desafíos",
    challengesRules: "Reglas de los Desafíos",
    rulesDailyResets: "Reinicios Diarios:",
    rulesDailyBody: " Las tareas diarias se reinician a las 00:00. ¡Complétalas para mantener tu racha!",
    rulesWeeklyCycle: "Ciclo Semanal:",
    rulesWeeklyBody: " Nuevos grandes desafíos cada Lunes. Acumula victorias para subir de Nivel.",
    rulesDynamicDifficulty: "Dificultad Dinámica:",
    rulesDynamicBody: " Tus desafíos evolucionan contigo. Cuantas más victorias, más intensos serán los objetivos.",
    viewAbChallenges: "Ver Desafíos de Abdominales",
    communityChannels: "Canales de la Comunidad",
    socialFeed: "Feed Social",
    newPostButton: "+ Nueva Publicación",
    groupChallengeLabel: "Desafío en Grupo",
    collectiveProgress: "Progreso Colectivo",
    joinGroupChallenge: "Participar",
    notificationsFlow: "Flujo de Notificaciones",
    engagementRules: "Reglas de Compromiso",
    rule1: "Máximo de 2 notificaciones al día para evitar fatiga.",
    rule2: "Tono conversacional y empoderador (estilo compañera de entrenamiento).",
    rule3: "Personalización basada en la hora de entrenamiento habitual del usuario.",
    journey21Days: "Tu Trayectoria de 21 Días",
    communityLabel: "Comunidad",
    communitySubtitle: "Únete a 4.2k alumnos que están transformando su cuerpo ahora.",
    markCompleted: "Marcar como Completada",
    lessonObjective: "Objetivo de la Clase",
    biomechanicsTip: "Consejo de Biomecánica",
    biomechanicsTipBody: "Mantén los talones a 10cm de la pared.",
    muscleFocus: "Enfoque Muscular",
    muscleFocusBody: "Activación profunda del transverso abdominal.",
    firstVictoryAwaits: "Tu \"Primera Victoria\" te espera.",
    completedBtn: "¡Clase Completada!",
    actionCompleted: "¡Acción realizada!",
    microLessonTip: "Consejo: Aprieta el abdomen como si fueras a llevar el ombligo a la pared.",
    selectLang: "Idioma:",
    notifLabel: "Disparador:",
    postTimePrefix: "hace d",
    rewardText: "Recompensa:",
    videoType: "Video",
    practiceType: "Práctica",
    completedStatus: "¡Completada!",
    actionRequired: "Acción requerida:",
    installBtn: "Instalar App",
    installTitle: "¡Reto Wall Pilates en tu Celular!",
    installDesc: "Añádelo a la pantalla de inicio para entrenar offline y recibir recordatorios diarios."
  },
  en: {
    subtitle: "Your best posture.",
    challengeTitle: "Abdominal Challenges",
    powerInCore: "Power in the Core",
    acceptChallenge: "Accept Challenge!",
    congratsTitle: "Achievement Unlocked!",
    congratsBody: "You have completed an important milestone in your transformation journey.",
    rewardLabel: "Reward",
    pointsAdded: "Points and Badge Added!",
    ptsSuffix: "PTS",
    tabJourney: "Journey",
    tabChallenges: "Challenges",
    tabStrategy: "Strategy",
    tabCommunity: "Community",
    startNowTitle: "Start Now",
    startNowBody: "Your first session takes less than 5 minutes. Shall we test your posture?",
    startFirstLesson: "Start 1st Lesson",
    transformationModules: "Transformation Modules",
    challengesSystem: "Challenges System",
    challengesRules: "Challenge Rules",
    rulesDailyResets: "Daily Resets:",
    rulesDailyBody: " Daily tasks reset at 00:00. Complete them so you don't lose your streak!",
    rulesWeeklyCycle: "Weekly Cycle:",
    rulesWeeklyBody: " New big challenges every Monday. Accumulate victories to Level Up.",
    rulesDynamicDifficulty: "Dynamic Difficulty:",
    rulesDynamicBody: " Your challenges evolve with you. The more victories, the more intense the goals.",
    viewAbChallenges: "View Abdominal Challenges",
    communityChannels: "Community Channels",
    socialFeed: "Social Feed",
    newPostButton: "+ New Post",
    groupChallengeLabel: "Group Challenge",
    collectiveProgress: "Collective Progress",
    joinGroupChallenge: "Join In",
    notificationsFlow: "Notifications Flow",
    engagementRules: "Engagement Rules",
    rule1: "Maximum of 2 notifications per day to prevent fatigue.",
    rule2: "Conversational and empowering tone (workout partner style).",
    rule3: "Personalization based on the user's usual workout time.",
    journey21Days: "Your 21-Day Journey",
    communityLabel: "Community",
    communitySubtitle: "Join 4.2k training partners transforming their bodies right now.",
    markCompleted: "Mark as Completed",
    lessonObjective: "Lesson Objective",
    biomechanicsTip: "Biomechanics Tip",
    biomechanicsTipBody: "Keep heels 10cm away from the wall.",
    muscleFocus: "Muscle Focus",
    muscleFocusBody: "Deep activation of the transverse abdominis.",
    firstVictoryAwaits: "Your \"First Victory\" awaits.",
    completedBtn: "Lesson Completed!",
    actionCompleted: "Action completed!",
    microLessonTip: "Tip: Squeeze your core as if bringing your navel to the wall.",
    selectLang: "Language:",
    notifLabel: "Trigger:",
    postTimePrefix: "d", 
    rewardText: "Reward:",
    videoType: "Video",
    practiceType: "Practice",
    completedStatus: "Completed!",
    actionRequired: "Action required:",
    installBtn: "Install App",
    installTitle: "Wall Pilates on your Phone!",
    installDesc: "Add to home screen to train offline and get daily workout alerts."
  }
};

export default function App() {
  const [lang, setLang] = useState<Lang>('pt');
  
  // Track completions persistently across languages
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set<string>());
  const [completedChallenges, setCompletedChallenges] = useState<Set<string>>(new Set<string>());

  const [modules, setModules] = useState<Module[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [activeTab, setActiveTab] = useState<'modules' | 'challenges' | 'strategy' | 'community'>('modules');
  const [showAbChallenges, setShowAbChallenges] = useState(false);

  // PWA installation states
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [showInstallInstructions, setShowInstallInstructions] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Turn off banner if already installed/standalone
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setShowInstallBanner(false);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult: { outcome: string }) => {
      console.log('User choice outcome:', choiceResult.outcome);
      if (choiceResult.outcome === 'accepted') {
        setShowInstallBanner(false);
      }
      setDeferredPrompt(null);
    });
  };

  // Sync state data on language change
  useEffect(() => {
    const rawArchitecture = ARCHITECTURE_BY_LANG[lang];
    
    // Map modules and preserve lesson completions + calculate progress
    const updatedModules = rawArchitecture.modules.map(m => {
      const updatedLessons = m.lessons.map(l => ({
        ...l,
        isCompleted: completedLessons.has(l.id)
      }));
      const completedCount = updatedLessons.filter(l => l.isCompleted).length;
      const progress = m.lessonCount > 0 ? Math.round((completedCount / m.lessonCount) * 100) : 0;
      
      return {
        ...m,
        lessons: updatedLessons,
        progress,
        isLocked: false // evaluated below
      };
    });

    // Unlocking flow
    for (let i = 0; i < updatedModules.length; i++) {
      if (i === 0) {
        updatedModules[i].isLocked = false;
      } else {
        const prevModule = updatedModules[i - 1];
        updatedModules[i].isLocked = prevModule.progress < 100;
      }
    }

    setModules(updatedModules);

    // Keep active module in sync with translations
    if (selectedModule) {
      const liveMod = updatedModules.find(m => m.id === selectedModule.id);
      if (liveMod) setSelectedModule(liveMod);
    }

    // Map challenges and preserve completions
    const updatedChallenges = rawArchitecture.challenges.map(c => ({
      ...c,
      isCompleted: completedChallenges.has(c.id)
    }));
    setChallenges(updatedChallenges);
  }, [lang, completedLessons, completedChallenges]);

  const t = UI_TRANSLATIONS[lang];

  const abdominalChallengesByLang: Record<Lang, Array<{ name: string, duration: string, difficulty: string }>> = {
    pt: [
      { name: "Prancha Wall-Assisted", duration: "1 min", difficulty: "Fácil" },
      { name: "Vibração de Core na Parede", duration: "45 seg", difficulty: "Média" },
      { name: "Crunch Vertical com Pernas Elevadas", duration: "15 reps", difficulty: "Intensa" },
      { name: "Hold Isométrico 90º", duration: "2 min", difficulty: "Desafiante" }
    ],
    es: [
      { name: "Plancha Wall-Assisted", duration: "1 min", difficulty: "Fácil" },
      { name: "Vibración de Core en la Pared", duration: "45 seg", difficulty: "Media" },
      { name: "Crunch Vertical con Piernas Elevadas", duration: "15 reps", difficulty: "Intensa" },
      { name: "Sostén Isométrico 90º", duration: "2 min", difficulty: "Desafiante" }
    ],
    en: [
      { name: "Wall-Assisted Plank", duration: "1 min", difficulty: "Easy" },
      { name: "Wall Core Vibration", duration: "45 sec", difficulty: "Medium" },
      { name: "Vertical Crunch with Legs Raised", duration: "15 reps", difficulty: "Intense" },
      { name: "90º Isometric Hold", duration: "2 min", difficulty: "Challenging" }
    ]
  };

  const abdominalChallenges = abdominalChallengesByLang[lang];

  // Initial onboarding logic
  const [showIntro, setShowIntro] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(0);

  const keyOnboarding = ONBOARDING_CONTENT_BY_LANG[lang];

  const handleNextOnboarding = () => {
    if (onboardingStep < keyOnboarding.length - 1) {
      setOnboardingStep(prev => prev + 1);
    } else {
      setShowIntro(false);
    }
  };

  if (showIntro) {
    return (
      <OnboardingFlow 
        key={keyOnboarding[onboardingStep].id} 
        screen={keyOnboarding[onboardingStep]} 
        onNext={handleNextOnboarding} 
        lang={lang}
        setLang={setLang}
      />
    );
  }

  const totalProgress = modules.length > 0 ? Math.round(
    (modules.reduce((acc, m) => acc + m.lessons.filter(l => l.isCompleted).length, 0) / 16) * 100
  ) : 0;

  const handleCompleteLesson = (moduleId: string, lessonId: string) => {
    setCompletedLessons(prev => {
      const next = new Set(prev);
      next.add(lessonId);
      return next;
    });

    // Check module progression to show beautiful achievements modal
    const currentModule = modules.find(m => m.id === moduleId);
    if (currentModule) {
      const completedCountPlusOne = currentModule.lessons.filter(l => l.isCompleted).length + (completedLessons.has(lessonId) ? 0 : 1);
      const isCompleteNow = completedCountPlusOne === currentModule.lessonCount;
      if (isCompleteNow) {
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3500);
      }
    }
    
    setCurrentScore(prev => prev + 50);
    setActiveLesson(null);
  };

  const handleCompleteChallenge = (challengeId: string) => {
    if (!completedChallenges.has(challengeId)) {
      setCompletedChallenges(prev => {
        const next = new Set(prev);
        next.add(challengeId);
        return next;
      });
      const chall = challenges.find(c => c.id === challengeId);
      if (chall) {
        setCurrentScore(score => score + chall.points);
      }
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  if (activeLesson) {
    return (
      <LessonPlayer 
        lesson={activeLesson} 
        module={selectedModule!} 
        onBack={() => setActiveLesson(null)} 
        onComplete={() => handleCompleteLesson(selectedModule!.id, activeLesson.id)}
        t={t}
      />
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg pb-20 text-brand-ink">
      {/* PWA Smart App Banner */}
      <AnimatePresence>
        {showInstallBanner && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-brand-ink text-white px-6 py-3 flex items-center justify-between text-xs font-sans sticky top-0 z-50 shadow-md border-b border-brand-gold/20 max-w-lg mx-auto rounded-b-2xl mt-0"
            id="pwa-install-banner"
          >
            <div className="flex items-center gap-3">
              <img 
                src="https://i.ibb.co/1JhLhtRP/Chat-GPT-Image-18-de-mai-de-2026-21-15-27.png" 
                alt="Logo" 
                className="w-10 h-10 rounded-xl border border-brand-gold/20 flex-shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-xs text-brand-gold">{t.installTitle}</p>
                <p className="text-[10px] text-gray-300 line-clamp-1">{t.installDesc}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0 ml-3">
              <button 
                onClick={handleInstallClick}
                className="bg-brand-gold hover:bg-brand-gold/90 text-white font-bold py-1 px-2.5 rounded-lg transition-all text-[10px] flex items-center gap-1"
                id="btn-trigger-pwa-install"
              >
                <Download size={10} />
                {t.installBtn}
              </button>
              <button 
                onClick={() => setShowInstallBanner(false)}
                className="text-gray-400 hover:text-white p-1"
                id="btn-close-pwa-banner"
              >
                <XCircle size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PWA Manual Install Instructions Modal */}
      <AnimatePresence>
        {showInstallInstructions && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-ink/80 backdrop-blur-sm z-[110] flex items-center justify-center p-6"
            onClick={() => setShowInstallInstructions(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setShowInstallInstructions(false)}
                className="absolute top-6 right-6 text-brand-muted hover:text-brand-ink transition-colors"
                id="btn-close-instructions"
              >
                <XCircle size={24} />
              </button>

              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold font-bold mb-4">
                <Download size={14} /> PWA App Integration
              </div>

              <h2 className="font-serif text-2xl mb-4 text-brand-ink">
                {lang === 'pt' ? 'Como Instalar?' : lang === 'es' ? '¿Cómo Instalar?' : 'How to Install?'}
              </h2>

              <p className="text-xs text-brand-muted mb-6 leading-relaxed">
                {lang === 'pt' 
                  ? 'Nosso aplicativo se comporta exatamente como um aplicativo nativo quando instalado.' 
                  : lang === 'es' 
                  ? 'Nuestra aplicación se comporta exactamente como una aplicación nativa cuando se instala.' 
                  : 'Our application works exactly like a native app when installed.'}
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-ink/5">
                  <h4 className="font-bold flex items-center gap-2 text-xs uppercase tracking-wider text-brand-gold">
                    Apple iOS (Safari)
                  </h4>
                  <p className="text-[11px] text-brand-muted mt-1 leading-relaxed">
                    {lang === 'pt' 
                      ? '1. Toque no botão de Compartilhar (ícone com seta para cima nos controles do Safari).\n2. Selecione "Adicionar à Tela de Início".'
                      : lang === 'es'
                      ? '1. Toca el botón de Compartir (icono de flecha hacia arriba en Safari).\n2. Selecciona "Añadir a la pantalla de inicio".'
                      : '1. Tap the Share button (Safari controls bar).\n2. Select "Add to Home Screen".'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-ink/5">
                  <h4 className="font-bold flex items-center gap-2 text-xs uppercase tracking-wider text-brand-gold">
                    Google Chrome / Android / Desktop
                  </h4>
                  <p className="text-[11px] text-brand-muted mt-1 leading-relaxed">
                    {lang === 'pt'
                      ? '1. Toque nos três pontinhos no canto superior.\n2. Toque em "Instalar Aplicativo".'
                      : lang === 'es'
                      ? '1. Toca los tres puntos en la esquina.\n2. Toca "Instalar Aplicación".'
                      : '1. Click/Tap the three dots on the corner.\n2. Click "Install App".'}
                  </p>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (deferredPrompt) {
                    handleInstallClick();
                  }
                  setShowInstallInstructions(false);
                }}
                className="w-full bg-brand-gold hover:bg-brand-gold/90 text-white py-3.5 rounded-2xl font-bold mt-6 shadow-md transition-all text-sm"
                id="btn-close-instructions-accept"
              >
                {deferredPrompt 
                  ? t.installBtn 
                  : lang === 'pt' ? 'Entendido!' : lang === 'es' ? '¡Entendido!' : 'Got it!'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Abdominal Challenges Modal */}
      <AnimatePresence>
        {showAbChallenges && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-ink/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setShowAbChallenges(false)}
                className="absolute top-6 right-6 text-brand-muted hover:text-brand-ink transition-colors"
                id="btn-close-abdominal"
              >
                <XCircle size={24} />
              </button>

              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold font-bold mb-6">
                <Flame size={14} /> {t.challengeTitle}
              </div>

              <h2 className="font-serif text-3xl mb-6 text-brand-ink">{t.powerInCore}</h2>

              <div className="space-y-4">
                {abdominalChallenges.map((challenge, i) => (
                  <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-brand-bg border border-brand-ink/5">
                    <div>
                      <h4 className="text-sm font-bold text-brand-ink">{challenge.name}</h4>
                      <p className="text-[10px] text-brand-muted uppercase tracking-wider">{challenge.difficulty}</p>
                    </div>
                    <div className="text-xs font-mono bg-white px-2 py-1 rounded-lg border border-brand-ink/5 text-brand-ink">
                      {challenge.duration}
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowAbChallenges(false)}
                className="w-full bg-brand-gold text-white py-4 rounded-2xl font-bold mt-8 shadow-lg hover:bg-brand-gold/90 transition-all font-sans"
                id="btn-accept-abdominal"
              >
                {t.acceptChallenge}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
          >
            <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm" id="celebration-overlay">
              <div className="w-20 h-20 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="text-brand-gold w-10 h-10" />
              </div>
              <h2 className="font-serif text-3xl mb-2">{t.congratsTitle}</h2>
              <p className="text-brand-muted mb-6">{t.congratsBody}</p>
              <div className="bg-brand-bg p-4 rounded-xl border border-brand-gold/30">
                <span className="text-sm uppercase tracking-widest text-brand-gold font-bold">{t.rewardLabel}</span>
                <p className="font-medium mt-1">{t.pointsAdded}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="px-6 pt-12 pb-8 max-w-lg mx-auto bg-brand-hero-bg rounded-b-[40px] mb-6">
        {/* Multilingual Selector & PWA Installer */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => {
              if (deferredPrompt) {
                handleInstallClick();
              } else {
                setShowInstallInstructions(true);
              }
            }}
            id="btn-pwa-manual-info"
            className="flex items-center gap-1.5 bg-brand-gold/15 text-brand-gold px-3 py-1 rounded-xl border border-brand-gold/25 text-[10px] font-bold hover:bg-brand-gold/20 transition-all cursor-pointer"
          >
            <Download size={10} />
            <span>PWA: {t.installBtn}</span>
          </button>

          <div className="flex items-center gap-1.5 bg-brand-ink/5 p-1 rounded-xl border border-brand-ink/5">
            <span className="text-[9px] uppercase font-bold text-brand-muted px-1.5">{t.selectLang}</span>
            {(['pt', 'es', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                id={`lang-sel-${l}`}
                className={`px-2 py-0.5 text-[10px] font-bold rounded-lg transition-all ${
                  lang === l 
                    ? 'bg-brand-gold text-white shadow-sm' 
                    : 'text-brand-muted hover:text-brand-ink hover:bg-brand-ink/5'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-between items-center mb-6"
        >
          <div className="flex items-center gap-3">
            <img 
              src="https://i.ibb.co/1JhLhtRP/Chat-GPT-Image-18-de-mai-de-2026-21-15-27.png" 
              alt="Desafio Wall Pilates Logo" 
              className="w-12 h-12 rounded-xl shadow-sm"
              referrerPolicy="no-referrer"
              id="header-logo"
            />
            <div>
              <h1 className="font-serif text-2xl leading-tight">Desafio Wall<br/><span className="text-brand-gold">Pilates</span></h1>
              <p className="text-brand-muted mt-1 text-[10px] italic">{t.subtitle}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-brand-gold">{currentScore} <span className="text-xs uppercase tracking-tighter text-brand-muted">{t.ptsSuffix}</span></div>
            <div className="w-24 h-1 bg-gray-200 mt-1 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-brand-gold" 
                initial={{ width: 0 }}
                animate={{ width: `${totalProgress}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex bg-brand-ink/5 p-1 rounded-2xl mb-8 sticky top-4 z-40 backdrop-blur-sm">
          <button 
            onClick={() => setActiveTab('modules')}
            id="tab-modules"
            className={`flex-1 py-3 px-1 sm:px-4 rounded-xl text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${activeTab === 'modules' ? 'bg-white shadow-sm text-brand-ink' : 'text-brand-muted'}`}
          >
            <Layout size={16} /> <span className="hidden min-[380px]:inline">{t.tabJourney}</span>
          </button>
          <button 
            onClick={() => setActiveTab('challenges')}
            id="tab-challenges"
            className={`flex-1 py-3 px-1 sm:px-4 rounded-xl text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${activeTab === 'challenges' ? 'bg-white shadow-sm text-brand-ink' : 'text-brand-muted'}`}
          >
            <Flame size={16} /> <span className="hidden min-[380px]:inline">{t.tabChallenges}</span>
          </button>
          <button 
            onClick={() => setActiveTab('strategy')}
            id="tab-strategy"
            className={`flex-1 py-3 px-1 sm:px-4 rounded-xl text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${activeTab === 'strategy' ? 'bg-white shadow-sm text-brand-ink' : 'text-brand-muted'}`}
          >
            <Bell size={16} /> <span className="hidden min-[380px]:inline">{t.tabStrategy}</span>
          </button>
          <button 
            onClick={() => setActiveTab('community')}
            id="tab-community"
            className={`flex-1 py-3 px-1 sm:px-4 rounded-xl text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${activeTab === 'community' ? 'bg-white shadow-sm text-brand-ink' : 'text-brand-muted'}`}
          >
            <Users size={16} /> <span className="hidden min-[380px]:inline">{t.tabCommunity}</span>
          </button>
        </div>

        {activeTab === 'modules' && totalProgress === 0 && modules.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-ink text-white p-6 rounded-2xl mb-8 shadow-xl"
            id="start-first-session-callout"
          >
            <h3 className="text-lg font-medium mb-1">{t.startNowTitle}</h3>
            <p className="text-sm text-brand-muted/80 mb-4">{t.startNowBody}</p>
            <button 
              onClick={() => {
                const firstMod = modules[0];
                setSelectedModule(firstMod);
                setActiveLesson(firstMod.lessons[0]);
              }}
              className="w-full bg-brand-gold hover:bg-brand-gold/90 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 group font-sans"
              id="btn-start-first-lesson"
            >
              {t.startFirstLesson} <Play size={18} className="fill-current group-hover:scale-110 transition-transform" />
            </button>
          </motion.div>
        )}
      </header>

      <main className="px-6 max-w-lg mx-auto space-y-6">
        {activeTab === 'modules' ? (
          <motion.div 
            key="modules-tab"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-6"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-muted font-bold mb-2">
              <Compass size={14} /> {t.transformationModules}
            </div>
            
            {modules.map((module) => (
              <ModuleCard 
                key={module.id}
                module={module}
                onClick={() => !module.isLocked && setSelectedModule(module === selectedModule ? null : module)}
                isActive={selectedModule?.id === module.id}
                onStartLesson={(lesson) => setActiveLesson(lesson)}
                t={t}
              />
            ))}
          </motion.div>
        ) : activeTab === 'challenges' ? (
          <motion.div 
            key="challenges-tab"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-muted font-bold mb-2">
              <Flame size={14} /> {t.challengesSystem}
            </div>
            
            <div className="grid gap-4">
              {challenges.map((challenge) => (
                <ChallengeCard 
                  key={challenge.id}
                  challenge={challenge}
                  onComplete={() => handleCompleteChallenge(challenge.id)}
                  t={t}
                />
              ))}
            </div>

            <section className="bg-white p-6 rounded-3xl border border-brand-ink/5 mt-8">
              <h4 className="font-serif text-xl mb-4">{t.challengesRules}</h4>
              <div className="space-y-4 text-xs text-brand-muted">
                <div className="flex gap-3">
                  <Clock size={16} className="text-brand-gold flex-shrink-0" />
                  <p><strong>{t.rulesDailyResets}</strong>{t.rulesDailyBody}</p>
                </div>
                <div className="flex gap-3">
                  <Calendar size={16} className="text-brand-gold flex-shrink-0" />
                  <p><strong>{t.rulesWeeklyCycle}</strong>{t.rulesWeeklyBody}</p>
                </div>
                <div className="flex gap-3">
                  <Zap size={16} className="text-brand-gold flex-shrink-0" />
                  <div className="flex-1">
                    <p><strong>{t.rulesDynamicDifficulty}</strong>{t.rulesDynamicBody}</p>
                    <button 
                      onClick={() => setShowAbChallenges(true)}
                      className="mt-2 text-brand-gold font-bold flex items-center gap-1 hover:underline"
                      id="btn-ab-challenges-trigger"
                    >
                      <Plus size={14} /> {t.viewAbChallenges}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        ) : activeTab === 'community' ? (
          <motion.div 
            key="community-tab"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <section>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-muted font-bold mb-4">
                <Users size={14} /> {t.communityChannels}
              </div>
              <div className="grid grid-cols-2 gap-4">
                {COMMUNITY_BY_LANG[lang].topics.map((topic) => (
                  <div key={topic.id} className="bg-white p-4 rounded-2xl border border-brand-ink/5 shadow-sm hover:shadow-md transition-all cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-3">
                      <topic.icon size={20} />
                    </div>
                    <h5 className="font-bold text-sm mb-1">{topic.title}</h5>
                    <p className="text-[10px] text-brand-muted line-clamp-1">{topic.description}</p>
                    <div className="mt-2 text-[10px] font-bold text-brand-gold">{topic.postCount} posts</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-muted font-bold">
                  <MessageSquare size={14} /> {t.socialFeed}
                </div>
                <button className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-sans" id="btn-new-publication">
                  {t.newPostButton}
                </button>
              </div>
              <div className="space-y-4">
                {COMMUNITY_BY_LANG[lang].feed.map((post) => (
                  <div key={post.id} className="bg-white p-5 rounded-3xl border border-brand-ink/5 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full border border-brand-bg bg-gray-100 animate-fade-in" />
                      <div className="flex-1">
                        <h5 className="font-bold text-sm">{post.author}</h5>
                        <div className="flex items-center gap-2 text-[10px] text-brand-muted">
                          <span>{post.time}</span>
                          {post.tag && (
                            <>
                              <span>•</span>
                              <span className="text-brand-gold font-bold">{post.tag}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-brand-ink leading-relaxed mb-4">{post.content}</p>
                    <div className="flex items-center gap-6 border-t border-brand-bg pt-4">
                      <button className="flex items-center gap-2 text-xs text-brand-muted hover:text-brand-gold transition-colors">
                        <Heart size={16} /> {post.likes}
                      </button>
                      <button className="flex items-center gap-2 text-xs text-brand-muted hover:text-brand-gold transition-colors">
                        <MessageSquare size={16} /> {post.comments}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-brand-ink text-white p-6 rounded-3xl shadow-xl overflow-hidden relative">
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold font-bold mb-4">
                  <Trophy size={14} /> {t.groupChallengeLabel}
                </div>
                <h4 className="font-serif text-2xl mb-2">{COMMUNITY_BY_LANG[lang].groupChallenges[0].name}</h4>
                <p className="text-xs text-brand-gold/80 mb-6">{COMMUNITY_BY_LANG[lang].groupChallenges[0].objective}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-[10px] uppercase font-bold">
                    <span>{t.collectiveProgress}</span>
                    <span>{COMMUNITY_BY_LANG[lang].groupChallenges[0].progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-gold" 
                      style={{ width: `${COMMUNITY_BY_LANG[lang].groupChallenges[0].progress}%` }} 
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-brand-ink bg-gray-500 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 50}`} alt="participant" />
                      </div>
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-brand-ink bg-brand-gold text-[8px] flex items-center justify-center font-bold">
                      +{COMMUNITY_BY_LANG[lang].groupChallenges[0].participants - 4}
                    </div>
                  </div>
                  <button className="bg-white text-brand-ink text-[10px] font-bold px-4 py-2 rounded-lg hover:bg-brand-gold hover:text-white transition-all font-sans" id="btn-participate-group">
                    {t.joinGroupChallenge}
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Users size={120} />
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div 
            key="strategy-tab"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <section>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-muted font-bold mb-6">
                <Bell size={14} /> {t.notificationsFlow}
              </div>
              <div className="space-y-4">
                {NOTIFICATION_FLOW_BY_LANG[lang].map((notif) => (
                  <NotificationRow key={notif.id} notif={notif} t={t} />
                ))}
              </div>
            </section>
            
            <section className="bg-white p-6 rounded-3xl border border-brand-ink/5">
              <h4 className="font-serif text-xl mb-4">{t.engagementRules}</h4>
              <ul className="space-y-3 text-sm text-brand-muted">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 flex-shrink-0" />
                  <span>{t.rule1}</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 flex-shrink-0" />
                  <span>{t.rule2}</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 flex-shrink-0" />
                  <span>{t.rule3}</span>
                </li>
              </ul>
            </section>
          </motion.div>
        )}

        {/* Global Progress Metrics */}
        {activeTab === 'modules' && ARCHITECTURE_BY_LANG[lang] && (
          <section className="mt-12 pt-8 border-t border-brand-ink/5">
            <h4 className="font-serif text-2xl mb-6">{t.journey21Days}</h4>
            <div className="space-y-4">
              {ARCHITECTURE_BY_LANG[lang].journey.checkpoints.map((cp, idx) => {
                const isPast = totalProgress > (idx + 1) * 20;
                return (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${isPast ? 'bg-brand-gold text-white' : 'bg-gray-100 text-brand-muted'}`}>
                      {isPast ? <CheckCircle2 size={12} /> : cp.day}
                    </div>
                    <div>
                      <h5 className={`text-sm font-bold ${isPast ? 'text-brand-ink' : 'text-brand-muted'}`}>{cp.label}</h5>
                      <p className="text-xs text-brand-muted leading-relaxed">{cp.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="mt-12 bg-white/50 p-6 rounded-3xl border border-brand-ink/5 flex items-center gap-6">
          <div className="flex-1">
            <h4 className="font-serif text-xl mb-1">{t.communityLabel}</h4>
            <p className="text-xs text-brand-muted">{t.communitySubtitle}</p>
          </div>
          <div className="flex -space-x-3">
            {[1,2,3].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-bg bg-gray-200 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 15}`} alt="User" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function ChallengeCard({ challenge, onComplete, t }: { challenge: Challenge, onComplete: () => void, t: Record<string, string>, key?: React.Key }) {
  const difficultyColors: Record<string, string> = {
    'fácil': 'bg-green-50 text-green-600',
    'easy': 'bg-green-50 text-green-600',
    'médio': 'bg-orange-50 text-orange-600',
    'medio': 'bg-orange-50 text-orange-600',
    'medium': 'bg-orange-50 text-orange-600',
    'difícil': 'bg-red-50 text-red-600',
    'dificil': 'bg-red-50 text-red-600',
    'hard': 'bg-red-50 text-red-600'
  };

  const typeIcons: Record<string, React.ReactNode> = {
    'diário': <Clock size={12} />,
    'diario': <Clock size={12} />,
    'daily': <Clock size={12} />,
    'semanal': <Calendar size={12} />,
    'weekly': <Calendar size={12} />,
    'mensal': <Star size={12} />,
    'mensual': <Star size={12} />,
    'monthly': <Star size={12} />,
    'especial': <Trophy size={12} />,
    'special': <Trophy size={12} />
  };

  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className={`p-5 rounded-2xl bg-white border border-brand-ink/5 shadow-sm transition-all ${challenge.isCompleted ? 'opacity-60 grayscale' : ''}`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${difficultyColors[challenge.difficulty] || 'bg-gray-100'}`}>
            {challenge.difficulty}
          </span>
          <span className="text-[10px] uppercase font-bold text-brand-muted flex items-center gap-1">
            {typeIcons[challenge.type] || <Star size={12} />} {challenge.type}
          </span>
        </div>
        <div className="text-brand-gold font-bold text-sm">+{challenge.points} XP</div>
      </div>
      
      <h4 className="font-bold mb-1 flex items-center gap-2">
        {challenge.name}
        {challenge.isCompleted && <CheckCircle2 size={14} className="text-green-500" />}
      </h4>
      <p className="text-xs text-brand-muted mb-4">{challenge.description}</p>
      
      {!challenge.isCompleted && (
        <button 
          onClick={onComplete}
          className="w-full py-2 bg-brand-bg hover:bg-brand-gold/10 text-brand-ink text-xs font-bold rounded-lg border border-brand-gold/20 transition-colors font-sans"
        >
          {t.markCompleted}
        </button>
      )}
    </motion.div>
  );
}

function OnboardingFlow({ screen, onNext, lang, setLang }: { 
  screen: OnboardingScreen, 
  onNext: () => void, 
  lang: Lang,
  setLang: (l: Lang) => void,
  key?: React.Key 
}) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [actionCompleted, setActionCompleted] = useState(false);
  const t = UI_TRANSLATIONS[lang];

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
  };

  const handleOptionClick = (option: string) => {
    if (screen.type === 'quiz') {
      setSelectedOptions(prev => 
        prev.includes(option) 
          ? prev.filter(o => o !== option) 
          : [...prev, option]
      );
    } else {
      setSelectedOptions([option]);
    }
  };

  return (
    <div className="min-h-screen bg-brand-hero-bg md:flex items-center justify-center p-6 text-brand-ink">
      <AnimatePresence mode="wait">
        <motion.div 
          key={screen.id}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-8 md:p-12 text-center"
        >
          {/* Multilingual Selector on Onboarding */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-1 bg-brand-ink/5 p-1 rounded-xl border border-brand-ink/5">
              {(['pt', 'es', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-0.5 text-[10px] font-bold rounded-md transition-all ${
                    lang === l 
                      ? 'bg-brand-gold text-white shadow-sm' 
                      : 'text-brand-muted hover:text-brand-ink hover:bg-brand-ink/5'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {screen.type === 'welcome' && (
            <div className="mb-8 w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center mx-auto overflow-hidden">
              <img 
                src="https://i.ibb.co/1JhLhtRP/Chat-GPT-Image-18-de-mai-de-2026-21-15-27.png" 
                alt="Logo" 
                className="w-full h-full object-cover animate-fade-in" 
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <h1 className="font-serif text-3xl md:text-4xl mb-4 leading-tight">
            {screen.title}
          </h1>

          {screen.subtitle && (
            <p className="text-brand-muted mb-6 leading-relaxed">
              {screen.subtitle}
            </p>
          )}

          {screen.copy && (
            <p className="text-brand-ink/80 mb-8 leading-relaxed">
              {screen.copy}
            </p>
          )}

          {screen.bullets && (
            <div className="text-left space-y-4 mb-8">
              {screen.bullets.map((bullet, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <div className="w-6 h-6 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-sm font-medium">{bullet}</span>
                </div>
              ))}
            </div>
          )}

          {screen.options && (
            <div className="space-y-3 mb-8">
              {screen.options.map((option, i) => {
                const isSelected = selectedOptions.includes(option);
                return (
                  <button 
                    key={i}
                    onClick={() => handleOptionClick(option)}
                    className={`w-full p-4 rounded-2xl border text-sm font-bold transition-all flex justify-between items-center ${
                      isSelected ? 'border-brand-gold bg-brand-gold/5 text-brand-gold' : 'border-brand-ink/5 hover:border-brand-gold/50'
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && <CheckCircle2 size={16} />}
                  </button>
                );
              })}
            </div>
          )}

          {screen.type === 'micro-lesson' && (
            <div 
              onClick={() => setActionCompleted(true)}
              className={`bg-brand-bg p-6 rounded-2xl mb-8 border transition-all cursor-pointer flex items-center gap-4 ${actionCompleted ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-gold/20'}`}
            >
              <Zap className={actionCompleted ? 'text-brand-gold' : 'text-brand-gold animate-pulse'} />
              <div>
                <p className="text-xs text-left italic">{t.microLessonTip}</p>
                {actionCompleted && <p className="text-[10px] text-brand-gold font-bold mt-1 text-left">{t.actionCompleted}</p>}
              </div>
              {actionCompleted && <CheckCircle2 size={16} className="text-brand-gold ml-auto animate-bounce-in" />}
            </div>
          )}

          <button 
            onClick={onNext}
            disabled={(screen.options && selectedOptions.length === 0 && screen.type !== 'commitment') || (screen.type === 'micro-lesson' && !actionCompleted)}
            className="w-full bg-brand-ink text-white py-5 rounded-2xl font-bold shadow-lg hover:bg-brand-gold transition-all disabled:opacity-30 disabled:cursor-not-allowed font-sans"
          >
            {screen.buttonText}
          </button>

          <div className="mt-8 flex justify-center gap-1.5">
            {ONBOARDING_CONTENT_BY_LANG[lang].map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  ONBOARDING_CONTENT_BY_LANG[lang].indexOf(screen) >= i ? 'w-6 bg-brand-gold' : 'w-1.5 bg-gray-200'
                }`} 
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface NotificationRowProps {
  notif: AppNotification;
  t: Record<string, string>;
  key?: React.Key;
}

function NotificationRow({ notif, t }: NotificationRowProps) {
  const typeLabels: Record<string, string> = {
    onboarding: 'Boas-vindas',
    engagement: 'Engajamento',
    reengagement: 'Reativação',
    celebration: 'Celebração',
    social: 'Social'
  };

  const channelIcons = {
    push: <Bell size={12} />,
    email: <MessageSquare size={12} />,
    whatsapp: <Users size={12} />
  };

  const typeColors = {
    onboarding: 'bg-blue-50 text-blue-600',
    engagement: 'bg-orange-50 text-orange-600',
    reengagement: 'bg-red-50 text-red-600',
    celebration: 'bg-green-50 text-green-600',
    social: 'bg-purple-50 text-purple-600'
  };

  return (
    <div className="bg-white p-4 rounded-2xl border border-brand-ink/5 shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${typeColors[notif.type] || 'bg-gray-100'}`}>
          {typeLabels[notif.type] || notif.type}
        </span>
        <div className="flex items-center gap-3 text-[10px] font-bold text-brand-muted">
          <span className="flex items-center gap-1">{channelIcons[notif.channel]} {notif.channel}</span>
          <span>•</span>
          <span>{notif.time}</span>
        </div>
      </div>
      <h5 className="font-bold text-sm mb-1">{notif.title}</h5>
      <p className="text-xs text-brand-muted mb-2">{notif.body}</p>
      <div className="text-[10px] text-brand-gold italic">{t.notifLabel} {notif.trigger}</div>
    </div>
  );
}

interface ModuleCardProps {
  module: Module;
  onClick: () => void;
  isActive: boolean;
  onStartLesson: (l: Lesson) => void;
  t: Record<string, string>;
  key?: React.Key;
}

function ModuleCard({ module, onClick, isActive, onStartLesson, t }: ModuleCardProps) {
  const Icon = module.icon;

  return (
    <motion.div 
      className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
        isActive ? 'ring-2 ring-brand-gold bg-white shadow-xl shadow-brand-gold/10' : 
        module.isLocked ? 'bg-gray-100/50 border-transparent opacity-60' : 'bg-white border-brand-ink/5 shadow-md shadow-brand-ink/5'
      }`}
    >
      <div 
        onClick={onClick}
        className={`p-6 flex items-center gap-4 ${module.isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
          isActive ? 'bg-brand-gold text-white' : 'bg-brand-bg text-brand-gold'
        }`}>
          {module.isLocked ? <Lock size={20} /> : <Icon size={24} />}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg">{module.name}</h3>
            {module.progress > 0 && !isActive && (
              <span className="text-[10px] font-bold bg-green-50 text-green-600 px-2 py-0.5 rounded-full">
                {module.progress}%
              </span>
            )}
          </div>
          <p className="text-xs text-brand-muted line-clamp-1">{module.objective}</p>
        </div>

        {!module.isLocked && (
          <motion.div animate={{ rotate: isActive ? 90 : 0 }}>
            <ChevronRight size={20} className="text-brand-muted" />
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {isActive && !module.isLocked && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-brand-ink/5"
          >
            <div className="p-4 space-y-2 bg-gray-50/50">
              {module.lessons.map((lesson, idx) => (
                <div 
                  key={lesson.id}
                  onClick={() => onStartLesson(lesson)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-white hover:shadow-sm cursor-pointer border border-transparent hover:border-brand-gold/20 transition-all group"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${lesson.isCompleted ? 'bg-green-100 text-green-600' : 'bg-white text-brand-muted border border-brand-ink/5'}`}>
                    {lesson.isCompleted ? <CheckCircle2 size={14} /> : <span className="text-[10px]">{idx + 1}</span>}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-medium ${lesson.isCompleted ? 'text-brand-muted line-through' : ''}`}>{lesson.title}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-brand-muted uppercase tracking-tighter">
                      <span>{lesson.duration}</span>
                      <span>•</span>
                      <span className="font-semibold">{lesson.action}</span>
                    </div>
                  </div>
                  <Play size={14} className="text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
            <div className="p-4 bg-brand-gold/5 flex justify-between items-center">
              <span className="text-[10px] uppercase font-bold text-brand-gold">{t.rewardText} {module.reward}</span>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={10} className={i < (module.progress/20) ? 'fill-brand-gold text-brand-gold' : 'text-gray-300'} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function LessonPlayer({ lesson, module, onBack, onComplete, t }: { 
  lesson: Lesson, 
  module: Module, 
  onBack: () => void,
  onComplete: () => void,
  t: Record<string, string>
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [completeStep, setCompleteStep] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-brand-bg overflow-y-auto text-brand-ink"
    >
      <div className="flex flex-col md:flex-row min-h-screen">
        <div className="md:w-2/3 bg-brand-ink h-[40vh] md:h-full relative flex items-center justify-center">
          <button 
            onClick={onBack}
            className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white z-10 hover:bg-white/20 transition-colors"
            id="player-back-btn"
          >
            <ArrowLeft size={20} />
          </button>
  
          {/* Video Placeholder */}
          <div className="text-center p-8">
            <motion.div 
              animate={{ scale: isPlaying ? [1, 1.05, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-6 text-white cursor-pointer shadow-2xl"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <div className="flex gap-1"><div className="w-1.5 h-6 bg-white"/><div className="w-1.5 h-6 bg-white"/></div> : <Play fill="white" size={32} />}
            </motion.div>
            <h2 className="text-white font-serif text-2xl">{lesson.title}</h2>
            <p className="text-brand-gold/60 mt-2">{module.name}</p>
          </div>
  
          <div className="absolute bottom-6 left-6 text-white/50 text-[10px] uppercase tracking-widest">
            {lesson.type === 'video' ? t.videoType : t.practiceType} • {lesson.duration}
          </div>
        </div>
  
        <div className="md:w-1/3 p-8 flex flex-col h-full overflow-y-visible bg-white">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold font-bold mb-4">
              <Star size={14} /> {t.lessonObjective}
            </div>
            <h3 className="font-serif text-3xl mb-4">{t.actionRequired} {lesson.action}</h3>
            <p className="text-brand-muted leading-relaxed">
              Nesta aula, focaremos no uso da parede como vetor de resistência imaterial. 
              Mantenha a escápula colada na superfície e sinta como o core estabiliza cada movimento.
            </p>

            {lesson.videoUrl && (
              <div className="mt-6 rounded-2xl overflow-hidden bg-black shadow-xl aspect-video border border-brand-ink/10 relative group">
                <iframe 
                  key={lesson.id}
                  src={lesson.videoUrl} 
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture" 
                  allowFullScreen
                  title={lesson.title}
                ></iframe>
              </div>
            )}
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-brand-ink/5">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                  <Zap size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold">{t.biomechanicsTip}</h4>
                  <p className="text-xs text-brand-muted">{t.biomechanicsTipBody}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-brand-ink/5">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                  <Target size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold">{t.muscleFocus}</h4>
                  <p className="text-xs text-brand-muted">{t.muscleFocusBody}</p>
                </div>
              </div>
            </div>
          </div>
  
           <div className="mt-8 pt-8 border-t border-brand-ink/5 pb-8">
             <p className="text-xs text-center text-brand-muted mb-4">{t.firstVictoryAwaits}</p>
             <button 
               onClick={() => {
                 setCompleteStep(true);
                 setTimeout(onComplete, 1000);
               }}
               id="player-complete-btn"
               className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 font-sans ${
                 completeStep ? 'bg-green-600 text-white animate-scale-up' : 'bg-brand-ink text-white hover:bg-brand-gold'
               }`}
             >
               {completeStep ? <><CheckCircle2 /> {t.completedStatus}</> : t.markCompleted}
             </button>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
