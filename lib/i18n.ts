export type Language = 'es' | 'en';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  header: {
    subtitle: string;
    laptop: string;
    external: string;
    switchUser: string;
    switchUserTitle: string;
    themeToLight: string;
    themeToDark: string;
    languageGroupLabel: string;
    switchToEs: string;
    switchToEn: string;
  };
  footer: {
    lab: string;
    course: string;
  };
  mobileBlocker: {
    title: string;
    descriptionBefore: string;
    descriptionStrong: string;
    descriptionAfter: string;
    openOnTitle: string;
    bulletLaptop: string;
    bulletDesktop: string;
    footer: string;
  };
  home: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitleBefore: string;
    subtitleStrong: string;
    subtitleAfter: string;
    cards: {
      measuredTitle: string;
      measuredBefore: string;
      measuredHold: string;
      measuredMiddle: string;
      measuredFlight: string;
      measuredAfter: string;
      taskTitle: string;
      taskBefore: string;
      taskAfter: string;
      durationTitle: string;
      durationBefore: string;
      durationStrong: string;
      durationAfter: string;
    };
    step1Title: string;
    step1Hint: string;
    teamBadge: (count: number) => string;
    otherLabel: string;
    guestBadge: (count: number) => string;
    customNameLabel: string;
    customNamePlaceholder: string;
    customNameMin: string;
    errors: {
      selectProfile: string;
      minChars: string;
    };
    step2Title: string;
    step2Hint: string;
    laptopTitle: string;
    laptopDesc: string;
    externalTitle: string;
    externalDesc: string;
    goalPrefix: string;
    goalFallbackName: string;
    attemptsRequired: (count: number) => string;
    startButton: string;
  };
  capture: {
    chipLowercase: string;
    chipNoBackspace: string;
    chipNaturalPace: string;
    instructionsSub: string;
    inputAriaLabel: string;
    focusActive: string;
    savingSample: string;
    savedToast: (seconds: string) => string;
    newRecord: string;
    supabaseError: (error: string) => string;
    exitConfirm: (current: number, total: number) => string;
    metrics: {
      lastDuration: string;
      fastest: string;
      average: string;
      resetLine: string;
      resetLineTitle: string;
    };
    precisionFooter: string;
    recorderErrors: {
      backspace: string;
      enter: string;
      mismatch: (expected: string, actual: string) => string;
      spaceKey: string;
      fallback: string;
    };
  };
  phrase: {
    spacebarTitle: string;
    hint: string;
    charsLabel: string;
  };
  progress: {
    title: string;
    attemptsUnit: string;
    msgStart: string;
    msgCompleted: string;
    msgAlmost: string;
    msgHalfway: string;
    msgKeepGoing: string;
  };
  completion: {
    badge: string;
    title: (name: string) => string;
    description: string;
    samplesSaved: string;
    bestTime: string;
    average: string;
    moreAttempts: string;
    backHome: string;
  };
}

export const translations: Record<Language, Translations> = {
  es: {
    meta: {
      title: 'Biometría por Dinámica de Tecleo | Fase 1: Recolección MLP',
      description:
        'Herramienta de recolección biométrica de pulsaciones de teclado para entrenamiento de redes neuronales (MLP) de ciberseguridad.',
    },
    header: {
      subtitle: 'Dinámica de Tecleo • Recolección Biométrica',
      laptop: 'Laptop',
      external: 'Externo',
      switchUser: 'Cambiar',
      switchUserTitle: 'Cambiar usuario o volver al inicio',
      themeToLight: 'Cambiar a modo claro',
      themeToDark: 'Cambiar a modo oscuro',
      languageGroupLabel: 'Selector de idioma',
      switchToEs: 'Cambiar idioma a Español',
      switchToEn: 'Cambiar idioma a Inglés',
    },
    footer: {
      lab: 'Laboratorio de Ciberseguridad e Inteligencia Artificial',
      course: 'Dinámica de Tecleo con Redes Neuronales MLP • Séptimo Semestre',
    },
    mobileBlocker: {
      title: 'Dispositivo móvil detectado',
      descriptionBefore: 'Este experimento de dinámica de tecleo requiere un ',
      descriptionStrong: 'teclado físico',
      descriptionAfter:
        ' de laptop o computadora de escritorio para registrar con precisión los tiempos de pulsación.',
      openOnTitle: 'Por favor abre este enlace en:',
      bulletLaptop: 'Una laptop o portátil',
      bulletDesktop: 'Una PC de escritorio con teclado externo',
      footer: 'Fase 1: Recolección Biométrica • Laboratorio IA',
    },
    home: {
      badge: 'Fase 1 • Recolección Biométrica de Dinámica de Tecleo',
      titlePrefix: 'Autenticación por ',
      titleHighlight: 'Dinámica de Tecleo',
      subtitleBefore:
        'Cada persona tiene un ritmo, duración de pulsación y pausas únicas al escribir. En este experimento registramos muestras de tecleo de alta precisión para entrenar una red neuronal ',
      subtitleStrong: 'Perceptrón Multicapa (MLP)',
      subtitleAfter: ' capaz de identificar al usuario.',
      cards: {
        measuredTitle: '¿Qué se mide?',
        measuredBefore: 'El tiempo de pulsación de cada tecla (',
        measuredHold: 'Hold Time',
        measuredMiddle: ') y los intervalos entre soltar una tecla y presionar la siguiente (',
        measuredFlight: 'Flight Time',
        measuredAfter: ').',
        taskTitle: '¿Qué harás?',
        taskBefore: 'Escribirás la frase fija ',
        taskAfter: ' a tu ritmo natural de tecleo.',
        durationTitle: '¿Cuánto demora?',
        durationBefore: 'Aproximadamente ',
        durationStrong: '2 a 3 minutos',
        durationAfter: ' en total. Escribe con calma, sin mayúsculas y de forma continua.',
      },
      step1Title: '¿Quién eres?',
      step1Hint: 'Selecciona tu perfil de participante',
      teamBadge: (count) => `Equipo (${count})`,
      otherLabel: 'Otro',
      guestBadge: (count) => `Invitado (${count})`,
      customNameLabel: 'Escribe tu nombre o apodo para registrar tus muestras:',
      customNamePlaceholder: 'Ej. Carlos Martínez',
      customNameMin: 'Mínimo 2 letras',
      errors: {
        selectProfile: 'Por favor selecciona tu nombre o la opción "Otro".',
        minChars: 'Por favor escribe tu nombre (mínimo 2 letras) para continuar.',
      },
      step2Title: '¿Qué tipo de teclado estás usando?',
      step2Hint: 'Selecciona la opción correspondiente',
      laptopTitle: 'Teclado de laptop',
      laptopDesc: 'Teclas integradas en tu computadora portátil',
      externalTitle: 'Teclado externo / escritorio',
      externalDesc: 'Conectado por cable USB o inalámbrico',
      goalPrefix: 'Meta configurada para',
      goalFallbackName: 'tu perfil',
      attemptsRequired: (count) => `${count} intentos requeridos`,
      startButton: 'Comenzar prueba de tecleo',
    },
    capture: {
      chipLowercase: 'Todo en minúsculas',
      chipNoBackspace: 'Sin tecla borrar',
      chipNaturalPace: 'Sin pausas forzadas',
      instructionsSub:
        'Escribe a tu ritmo natural continuo. Si te equivocas de tecla, la frase se reinicia automáticamente sin penalización.',
      inputAriaLabel: 'Área de captura de pulsaciones de teclado',
      focusActive: 'Capturador activo • Haz clic en pantalla si pierdes el foco',
      savingSample: 'Guardando muestra en Supabase...',
      savedToast: (seconds) => `+1 Muestra guardada · ${seconds}s`,
      newRecord: 'Nuevo récord',
      supabaseError: (error) =>
        `Aviso: No se pudo conectar con Supabase (${error}). La sesión sigue activa para continuar intentando.`,
      exitConfirm: (current, total) =>
        `Llevas ${current} de ${total} intentos registrados. ¿Seguro que deseas salir?`,
      metrics: {
        lastDuration: 'Última duración',
        fastest: 'Más rápido',
        average: 'Promedio',
        resetLine: 'Reiniciar línea',
        resetLineTitle: 'Reiniciar la frase actual si deseas empezar de nuevo',
      },
      precisionFooter:
        'Muestras biométricas procesadas con microsegundos de precisión (performance.now)',
      recorderErrors: {
        backspace: 'No se permite borrar. Escribe la frase de forma continua.',
        enter: 'No es necesario presionar Enter. La captura se completa sola.',
        mismatch: (expected, actual) =>
          `Tecla incorrecta. Se esperaba "${expected}" pero pulsaste "${actual}".`,
        spaceKey: 'espacio',
        fallback: 'Tecla incorrecta — la línea se reinició, intenta de nuevo',
      },
    },
    phrase: {
      spacebarTitle: 'Barra Espaciadora',
      hint: 'Escribe en minúsculas • La tecla activa está resaltada',
      charsLabel: 'caracteres',
    },
    progress: {
      title: 'Progreso de la sesión',
      attemptsUnit: 'intentos',
      msgStart: 'Empieza a tu ritmo natural',
      msgCompleted: '¡Meta alcanzada! Excelente trabajo',
      msgAlmost: '¡Casi terminas, últimos intentos!',
      msgHalfway: '¡Ya vas a la mitad!',
      msgKeepGoing: 'Buen ritmo, sigue así',
    },
    completion: {
      badge: 'Meta de sesión completada',
      title: (name) => `¡Muchas gracias, ${name}!`,
      description:
        'Tus muestras biométricas fueron registradas con precisión temporal limpia y ya están guardadas en Supabase para el entrenamiento del modelo MLP.',
      samplesSaved: 'Muestras guardadas',
      bestTime: 'Mejor tiempo',
      average: 'Promedio',
      moreAttempts: 'Hacer más intentos',
      backHome: 'Volver al inicio',
    },
  },
  en: {
    meta: {
      title: 'Keystroke Dynamics Biometrics | Phase 1: MLP Collection',
      description:
        'Biometric keystroke timing collection tool for training cybersecurity Multilayer Perceptron (MLP) neural networks.',
    },
    header: {
      subtitle: 'Keystroke Dynamics • Biometric Collection',
      laptop: 'Laptop',
      external: 'External',
      switchUser: 'Switch',
      switchUserTitle: 'Switch user or return to home',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      languageGroupLabel: 'Language selector',
      switchToEs: 'Switch language to Spanish',
      switchToEn: 'Switch language to English',
    },
    footer: {
      lab: 'Cybersecurity & Artificial Intelligence Lab',
      course: 'Keystroke Dynamics with MLP Neural Networks • 7th Semester',
    },
    mobileBlocker: {
      title: 'Mobile device detected',
      descriptionBefore: 'This keystroke dynamics experiment requires a ',
      descriptionStrong: 'physical keyboard',
      descriptionAfter:
        ' on a laptop or desktop computer to accurately record keystroke timing.',
      openOnTitle: 'Please open this link on:',
      bulletLaptop: 'A laptop computer',
      bulletDesktop: 'A desktop PC with an external keyboard',
      footer: 'Phase 1: Biometric Collection • AI Lab',
    },
    home: {
      badge: 'Phase 1 • Keystroke Dynamics Biometric Collection',
      titlePrefix: 'Authentication via ',
      titleHighlight: 'Keystroke Dynamics',
      subtitleBefore:
        'Everyone has a unique typing rhythm, key press duration, and pause pattern. In this experiment, we capture high-precision keystroke samples to train a ',
      subtitleStrong: 'Multilayer Perceptron (MLP)',
      subtitleAfter: ' neural network capable of identifying the user.',
      cards: {
        measuredTitle: 'What is measured?',
        measuredBefore: 'How long each key is pressed (',
        measuredHold: 'Hold Time',
        measuredMiddle: ') and the intervals between releasing one key and pressing the next (',
        measuredFlight: 'Flight Time',
        measuredAfter: ').',
        taskTitle: 'What will you do?',
        taskBefore: 'You will type the fixed phrase ',
        taskAfter: ' at your natural typing pace.',
        durationTitle: 'How long does it take?',
        durationBefore: 'Approximately ',
        durationStrong: '2 to 3 minutes',
        durationAfter: ' in total. Type calmly, in lowercase, and continuously.',
      },
      step1Title: 'Who are you?',
      step1Hint: 'Select your participant profile',
      teamBadge: (count) => `Team (${count})`,
      otherLabel: 'Other',
      guestBadge: (count) => `Guest (${count})`,
      customNameLabel: 'Enter your name or nickname to record your samples:',
      customNamePlaceholder: 'e.g. Alex Johnson',
      customNameMin: 'Min. 2 chars',
      errors: {
        selectProfile: 'Please select your name or the "Other" option.',
        minChars: 'Please enter your name (at least 2 characters) to continue.',
      },
      step2Title: 'What type of keyboard are you using?',
      step2Hint: 'Select the matching option',
      laptopTitle: 'Laptop keyboard',
      laptopDesc: 'Built-in keys on your laptop computer',
      externalTitle: 'External / desktop keyboard',
      externalDesc: 'Connected via USB cable or wireless',
      goalPrefix: 'Session goal set for',
      goalFallbackName: 'your profile',
      attemptsRequired: (count) => `${count} attempts required`,
      startButton: 'Start typing test',
    },
    capture: {
      chipLowercase: 'All lowercase',
      chipNoBackspace: 'No backspace',
      chipNaturalPace: 'Natural pace',
      instructionsSub:
        'Type continuously at your natural pace. If you hit a wrong key, the line resets automatically with no penalty.',
      inputAriaLabel: 'Keystroke capture input area',
      focusActive: 'Capture active • Click anywhere if focus is lost',
      savingSample: 'Saving sample to Supabase...',
      savedToast: (seconds) => `+1 Sample saved · ${seconds}s`,
      newRecord: 'New record',
      supabaseError: (error) =>
        `Notice: Could not reach Supabase (${error}). Your session remains active so you can keep trying.`,
      exitConfirm: (current, total) =>
        `You have recorded ${current} of ${total} attempts. Are you sure you want to leave?`,
      metrics: {
        lastDuration: 'Last duration',
        fastest: 'Fastest',
        average: 'Average',
        resetLine: 'Reset line',
        resetLineTitle: 'Reset the current phrase to start over',
      },
      precisionFooter:
        'Biometric samples processed with sub-millisecond precision (performance.now)',
      recorderErrors: {
        backspace: 'Backspace is not allowed. Type the phrase continuously.',
        enter: 'No need to press Enter. Capture completes automatically.',
        mismatch: (expected, actual) =>
          `Wrong key. Expected "${expected}" but pressed "${actual}".`,
        spaceKey: 'space',
        fallback: 'Wrong key — the line was reset, please try again',
      },
    },
    phrase: {
      spacebarTitle: 'Spacebar',
      hint: 'Type in lowercase • The active key is highlighted',
      charsLabel: 'chars',
    },
    progress: {
      title: 'Session progress',
      attemptsUnit: 'attempts',
      msgStart: 'Start at your natural pace',
      msgCompleted: 'Goal reached! Great job',
      msgAlmost: 'Almost done, just a few left!',
      msgHalfway: "You're halfway there!",
      msgKeepGoing: 'Great rhythm, keep it up',
    },
    completion: {
      badge: 'Session goal completed',
      title: (name) => `Thank you very much, ${name}!`,
      description:
        'Your biometric samples were recorded with clean timing precision and are now saved in Supabase for MLP model training.',
      samplesSaved: 'Samples saved',
      bestTime: 'Best time',
      average: 'Average',
      moreAttempts: 'Do more attempts',
      backHome: 'Back to home',
    },
  },
};
