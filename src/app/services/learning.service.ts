import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Tutorial, LearningProgress, Achievement, User } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class LearningService {
  private tutorialsSignal = signal<Tutorial[]>([]);
  private languageRankingsSignal = signal<any[]>([]);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.initializeTutorials();
    this.initializeLanguageRankings();
  }

  get tutorials() {
    return this.tutorialsSignal;
  }

  get languageRankings() {
    return this.languageRankingsSignal;
  }

  private initializeTutorials(): void {
    const tutorials: Tutorial[] = [
      {
        id: 'js-basics',
        language: 'JavaScript',
        title: 'JavaScript Fundamentals',
        description: 'Impara le basi di JavaScript: variabili, funzioni, oggetti e manipolazione del DOM.',
        difficulty: 'Beginner',
        duration: 120,
        category: 'Programming',
        tags: ['javascript', 'web', 'frontend'],
        rating: 4.8,
        studentsCount: 15420,
        lessons: [
          {
            id: 'js-1',
            title: 'Introduzione a JavaScript',
            content: 'JavaScript è un linguaggio di programmazione interpretato, orientato agli oggetti...',
            duration: 15,
            order: 1,
            exercises: [
              {
                id: 'js-ex-1',
                type: 'multiple-choice',
                question: 'Quale delle seguenti è la sintassi corretta per dichiarare una variabile in JavaScript?',
                options: ['var x = 5;', 'variable x = 5;', 'let x = 5;', 'const x = 5;'],
                correctAnswer: 'let x = 5;',
                explanation: 'In JavaScript moderno, si usa "let" per dichiarare variabili che possono essere riassegnate.'
              }
            ]
          },
          {
            id: 'js-2',
            title: 'Variabili e Tipi di Dati',
            content: 'In JavaScript abbiamo diversi tipi di dati: stringhe, numeri, booleani, array, oggetti...',
            duration: 20,
            order: 2,
            exercises: [
              {
                id: 'js-ex-2',
                type: 'coding',
                question: 'Crea una variabile chiamata "nome" e assegnale il tuo nome.',
                correctAnswer: 'let nome = "Il tuo nome";',
                explanation: 'Usa la sintassi let per dichiarare la variabile e le virgolette per la stringa.'
              }
            ]
          }
        ]
      },
      {
        id: 'python-basics',
        language: 'Python',
        title: 'Python per Principianti',
        description: 'Inizia il tuo viaggio nella programmazione con Python, il linguaggio più amichevole per i principianti.',
        difficulty: 'Beginner',
        duration: 180,
        category: 'Programming',
        tags: ['python', 'beginner', 'data-science'],
        rating: 4.9,
        studentsCount: 23450,
        lessons: [
          {
            id: 'py-1',
            title: 'Installazione e Primo Programma',
            content: 'Python è un linguaggio di programmazione ad alto livello, interpretato...',
            duration: 25,
            order: 1,
            exercises: [
              {
                id: 'py-ex-1',
                type: 'multiple-choice',
                question: 'Quale comando si usa per stampare "Hello World" in Python?',
                options: ['console.log("Hello World")', 'print("Hello World")', 'echo "Hello World"', 'System.out.println("Hello World")'],
                correctAnswer: 'print("Hello World")',
                explanation: 'In Python si usa la funzione print() per stampare output.'
              }
            ]
          }
        ]
      },
      {
        id: 'react-basics',
        language: 'React',
        title: 'React Fundamentals',
        description: 'Impara a creare interfacce utente moderne e interattive con React.',
        difficulty: 'Intermediate',
        duration: 240,
        category: 'Framework',
        tags: ['react', 'frontend', 'javascript'],
        rating: 4.7,
        studentsCount: 18930,
        lessons: [
          {
            id: 'react-1',
            title: 'Introduzione a React',
            content: 'React è una libreria JavaScript per la creazione di interfacce utente...',
            duration: 30,
            order: 1,
            exercises: [
              {
                id: 'react-ex-1',
                type: 'multiple-choice',
                question: 'Quale hook si usa per gestire lo stato in un componente funzionale?',
                options: ['useState', 'useEffect', 'useContext', 'useReducer'],
                correctAnswer: 'useState',
                explanation: 'useState è l\'hook principale per gestire lo stato locale in componenti funzionali.'
              }
            ]
          }
        ]
      }
    ];

    this.tutorialsSignal.set(tutorials);
  }

  private initializeLanguageRankings(): void {
    const rankings = [
      { language: 'JavaScript', popularity: 95, growth: 2.1, jobs: 1250000, salary: 85000 },
      { language: 'Python', popularity: 90, growth: 3.2, jobs: 980000, salary: 92000 },
      { language: 'Java', popularity: 80, growth: 1.5, jobs: 850000, salary: 88000 },
      { language: 'C#', popularity: 75, growth: 1.8, jobs: 650000, salary: 82000 },
      { language: 'PHP', popularity: 70, growth: 0.5, jobs: 450000, salary: 75000 },
      { language: 'C++', popularity: 65, growth: 1.2, jobs: 380000, salary: 95000 },
      { language: 'TypeScript', popularity: 85, growth: 4.5, jobs: 320000, salary: 95000 },
      { language: 'Go', popularity: 70, growth: 2.8, jobs: 180000, salary: 105000 },
      { language: 'Rust', popularity: 60, growth: 3.5, jobs: 95000, salary: 115000 },
      { language: 'Swift', popularity: 75, growth: 2.3, jobs: 280000, salary: 98000 }
    ];

    this.languageRankingsSignal.set(rankings);
  }

  getTutorialsByLanguage(language: string): Tutorial[] {
    return this.tutorialsSignal().filter(t => t.language === language);
  }

  getTutorialById(id: string): Tutorial | undefined {
    return this.tutorialsSignal().find(t => t.id === id);
  }

  updateLearningProgress(user: User, language: string, progress: Partial<LearningProgress>): User {
    const currentProgress = user.learningProgress?.[language] || {
      language,
      currentLevel: 'Beginner',
      completedLessons: 0,
      totalLessons: 0,
      studyTime: 0,
      lastStudied: new Date().toISOString(),
      quizScore: 0,
      projectsCompleted: 0
    };

    const updatedProgress = { ...currentProgress, ...progress };
    const updatedUser = {
      ...user,
      learningProgress: {
        ...user.learningProgress,
        [language]: updatedProgress
      }
    };

    return updatedUser;
  }

  calculateStreak(user: User): number {
    if (!user.lastStudyDate) return 0;
    
    const lastStudy = new Date(user.lastStudyDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastStudy.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays <= 1 ? (user.streakDays || 0) + 1 : 0;
  }

  getAchievements(): Achievement[] {
    return [
      {
        id: 'first-lesson',
        name: 'Primo Passo',
        description: 'Completa la tua prima lezione',
        icon: '🎯',
        unlockedAt: '',
        category: 'learning'
      },
      {
        id: 'week-streak',
        name: 'Dedizione Settimanale',
        description: 'Studia per 7 giorni consecutivi',
        icon: '🔥',
        unlockedAt: '',
        category: 'streak'
      },
      {
        id: 'language-master',
        name: 'Maestro del Linguaggio',
        description: 'Completa tutti i tutorial di un linguaggio',
        icon: '🏆',
        unlockedAt: '',
        category: 'learning'
      },
      {
        id: 'social-learner',
        name: 'Apprendista Social',
        description: 'Connetti il tuo profilo GitHub e LinkedIn',
        icon: '🤝',
        unlockedAt: '',
        category: 'social'
      }
    ];
  }

  checkAndUnlockAchievements(user: User): Achievement[] {
    const achievements = this.getAchievements();
    const unlockedAchievements: Achievement[] = [];
    const now = new Date().toISOString();

    // Controlla se ha completato la prima lezione
    if (user.completedTutorials && user.completedTutorials.length > 0) {
      const firstLesson = achievements.find(a => a.id === 'first-lesson');
      if (firstLesson && !user.achievements?.find(a => a.id === 'first-lesson')) {
        firstLesson.unlockedAt = now;
        unlockedAchievements.push(firstLesson);
      }
    }

    // Controlla la streak settimanale
    if (user.streakDays && user.streakDays >= 7) {
      const weekStreak = achievements.find(a => a.id === 'week-streak');
      if (weekStreak && !user.achievements?.find(a => a.id === 'week-streak')) {
        weekStreak.unlockedAt = now;
        unlockedAchievements.push(weekStreak);
      }
    }

    // Controlla se ha completato tutti i tutorial di un linguaggio
    if (user.learningProgress) {
      for (const [language, progress] of Object.entries(user.learningProgress)) {
        if (progress.completedLessons >= progress.totalLessons && progress.totalLessons > 0) {
          const languageMaster = achievements.find(a => a.id === 'language-master');
          if (languageMaster && !user.achievements?.find(a => a.id === 'language-master')) {
            languageMaster.unlockedAt = now;
            unlockedAchievements.push(languageMaster);
          }
        }
      }
    }

    // Controlla se ha connesso i profili social
    if (user.githubUrl && user.linkedinUrl) {
      const socialLearner = achievements.find(a => a.id === 'social-learner');
      if (socialLearner && !user.achievements?.find(a => a.id === 'social-learner')) {
        socialLearner.unlockedAt = now;
        unlockedAchievements.push(socialLearner);
      }
    }

    return unlockedAchievements;
  }

  getStudyStats(user: User) {
    const totalStudyTime = user.totalStudyTime || 0;
    const streakDays = user.streakDays || 0;
    const completedTutorials = user.completedTutorials?.length || 0;
    const totalLanguages = user.learningProgress ? Object.keys(user.learningProgress).length : 0;
    const averageScore = user.learningProgress ? 
      Object.values(user.learningProgress).reduce((acc, prog) => acc + prog.quizScore, 0) / Object.values(user.learningProgress).length : 0;

    return {
      totalStudyTime,
      streakDays,
      completedTutorials,
      totalLanguages,
      averageScore: Math.round(averageScore),
      totalProjects: user.learningProgress ? 
        Object.values(user.learningProgress).reduce((acc, prog) => acc + prog.projectsCompleted, 0) : 0
    };
  }
}
