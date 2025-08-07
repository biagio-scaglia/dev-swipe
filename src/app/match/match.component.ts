import { Component, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

interface ProgrammingLanguage {
  id: string;
  name: string;
  description: string;
  useCases: string[];
  image: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  popularity: number;
  yearCreated: number;
  category: 'Language' | 'Framework' | 'Library' | 'Tool';
  developerType: string[];
}

@Component({
  selector: 'app-match',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './match.component.html',
  styleUrls: ['./match.component.css']
})
export class MatchComponent implements OnInit {
  currentLanguageIndex = signal(0);
  selectedLanguages = signal<string[]>([]);
  processedLanguages = signal<Set<string>>(new Set());
  
  programmingLanguages: ProgrammingLanguage[] = [
    // Languages
    {
      id: 'javascript',
      name: 'JavaScript',
      description: 'Il linguaggio di programmazione più popolare al mondo per lo sviluppo web. Permette di creare applicazioni interattive e dinamiche.',
      useCases: ['Sviluppo Web Frontend', 'Applicazioni Web', 'Game Development', 'Mobile Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      difficulty: 'Beginner',
      popularity: 95,
      yearCreated: 1995,
      category: 'Language',
      developerType: ['Frontend Developer', 'Full Stack Developer', 'Web Developer']
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      description: 'Superset di JavaScript che aggiunge tipizzazione statica, rendendo il codice più sicuro e manutenibile.',
      useCases: ['Sviluppo Enterprise', 'Applicazioni Complesse', 'Angular Development', 'Node.js Backend'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      difficulty: 'Intermediate',
      popularity: 85,
      yearCreated: 2012,
      category: 'Language',
      developerType: ['Frontend Developer', 'Full Stack Developer', 'Enterprise Developer']
    },
    {
      id: 'python',
      name: 'Python',
      description: 'Linguaggio versatile e leggibile, perfetto per principianti e professionisti. Ideale per data science e AI.',
      useCases: ['Data Science', 'Machine Learning', 'Web Development', 'Automation'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      difficulty: 'Beginner',
      popularity: 90,
      yearCreated: 1991,
      category: 'Language',
      developerType: ['Data Scientist', 'ML Engineer', 'Backend Developer', 'DevOps Engineer']
    },
    {
      id: 'java',
      name: 'Java',
      description: 'Linguaggio enterprise robusto e scalabile, utilizzato per applicazioni aziendali e Android development.',
      useCases: ['Enterprise Software', 'Android Development', 'Big Data', 'Cloud Applications'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      difficulty: 'Intermediate',
      popularity: 80,
      yearCreated: 1995,
      category: 'Language',
      developerType: ['Backend Developer', 'Android Developer', 'Enterprise Developer']
    },
    {
      id: 'csharp',
      name: 'C#',
      description: 'Linguaggio Microsoft per lo sviluppo di applicazioni Windows, giochi e applicazioni enterprise.',
      useCases: ['Game Development', 'Windows Apps', 'Web Development', 'Mobile Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
      difficulty: 'Intermediate',
      popularity: 75,
      yearCreated: 2000,
      category: 'Language',
      developerType: ['Game Developer', 'Windows Developer', 'Backend Developer']
    },
    {
      id: 'php',
      name: 'PHP',
      description: 'Linguaggio server-side per lo sviluppo web, utilizzato da WordPress e molti CMS popolari.',
      useCases: ['Web Development', 'CMS Development', 'E-commerce', 'API Development'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
      difficulty: 'Beginner',
      popularity: 70,
      yearCreated: 1994,
      category: 'Language',
      developerType: ['Backend Developer', 'WordPress Developer', 'CMS Developer']
    },
    {
      id: 'cpp',
      name: 'C++',
      description: 'Linguaggio di programmazione ad alte prestazioni, utilizzato per sistemi operativi e giochi.',
      useCases: ['Game Development', 'System Programming', 'Embedded Systems', 'High Performance Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
      difficulty: 'Advanced',
      popularity: 65,
      yearCreated: 1985,
      category: 'Language',
      developerType: ['System Developer', 'Game Developer', 'Embedded Developer']
    },
    {
      id: 'ruby',
      name: 'Ruby',
      description: 'Linguaggio elegante e produttivo, famoso per il framework Ruby on Rails.',
      useCases: ['Web Development', 'Startup Development', 'Prototyping', 'Automation'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg',
      difficulty: 'Beginner',
      popularity: 60,
      yearCreated: 1995,
      category: 'Language',
      developerType: ['Backend Developer', 'Rails Developer', 'Startup Developer']
    },
    {
      id: 'go',
      name: 'Go',
      description: 'Linguaggio moderno di Google per sistemi distribuiti e applicazioni cloud-native.',
      useCases: ['Cloud Services', 'Microservices', 'DevOps Tools', 'Network Services'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
      difficulty: 'Intermediate',
      popularity: 70,
      yearCreated: 2009,
      category: 'Language',
      developerType: ['Backend Developer', 'DevOps Engineer', 'Cloud Developer']
    },
    {
      id: 'swift',
      name: 'Swift',
      description: 'Linguaggio Apple per lo sviluppo di applicazioni iOS, macOS e watchOS.',
      useCases: ['iOS Development', 'macOS Apps', 'Apple Ecosystem', 'Mobile Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg',
      difficulty: 'Intermediate',
      popularity: 75,
      yearCreated: 2014,
      category: 'Language',
      developerType: ['iOS Developer', 'Mobile Developer', 'Apple Developer']
    },
    {
      id: 'kotlin',
      name: 'Kotlin',
      description: 'Linguaggio moderno per Android development, più sicuro e conciso di Java.',
      useCases: ['Android Development', 'Server-side Development', 'Multi-platform Apps', 'Spring Boot'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg',
      difficulty: 'Intermediate',
      popularity: 80,
      yearCreated: 2011,
      category: 'Language',
      developerType: ['Android Developer', 'Backend Developer', 'Mobile Developer']
    },
    {
      id: 'rust',
      name: 'Rust',
      description: 'Linguaggio di sistemi che garantisce sicurezza della memoria senza garbage collection.',
      useCases: ['System Programming', 'WebAssembly', 'Embedded Systems', 'Performance Critical Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg',
      difficulty: 'Advanced',
      popularity: 60,
      yearCreated: 2010,
      category: 'Language',
      developerType: ['System Developer', 'Embedded Developer', 'Performance Developer']
    },
    // Frameworks
    {
      id: 'react',
      name: 'React',
      description: 'Library JavaScript per la creazione di interfacce utente interattive e componenti riutilizzabili.',
      useCases: ['Frontend Development', 'Single Page Apps', 'Mobile Apps', 'Progressive Web Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      difficulty: 'Intermediate',
      popularity: 90,
      yearCreated: 2013,
      category: 'Framework',
      developerType: ['Frontend Developer', 'React Developer', 'UI/UX Developer']
    },
    {
      id: 'angular',
      name: 'Angular',
      description: 'Framework completo per lo sviluppo di applicazioni web dinamiche e scalabili.',
      useCases: ['Enterprise Applications', 'Large Scale Apps', 'Progressive Web Apps', 'Mobile Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
      difficulty: 'Intermediate',
      popularity: 80,
      yearCreated: 2010,
      category: 'Framework',
      developerType: ['Frontend Developer', 'Angular Developer', 'Enterprise Developer']
    },
    {
      id: 'vue',
      name: 'Vue.js',
      description: 'Framework progressivo per la creazione di interfacce utente, facile da imparare e utilizzare.',
      useCases: ['Frontend Development', 'Single Page Apps', 'Component Libraries', 'Progressive Web Apps'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
      difficulty: 'Beginner',
      popularity: 85,
      yearCreated: 2014,
      category: 'Framework',
      developerType: ['Frontend Developer', 'Vue Developer', 'UI Developer']
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      description: 'Runtime JavaScript per lo sviluppo di applicazioni server-side e API.',
      useCases: ['Backend Development', 'API Development', 'Real-time Apps', 'Microservices'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      difficulty: 'Intermediate',
      popularity: 85,
      yearCreated: 2009,
      category: 'Framework',
      developerType: ['Backend Developer', 'Full Stack Developer', 'API Developer']
    },
    {
      id: 'express',
      name: 'Express.js',
      description: 'Framework web minimalista e flessibile per Node.js, ideale per API e applicazioni web.',
      useCases: ['API Development', 'Web Applications', 'REST Services', 'Microservices'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
      difficulty: 'Intermediate',
      popularity: 80,
      yearCreated: 2010,
      category: 'Framework',
      developerType: ['Backend Developer', 'API Developer', 'Full Stack Developer']
    },
    {
      id: 'django',
      name: 'Django',
      description: 'Framework web Python ad alto livello che promuove lo sviluppo rapido e pulito.',
      useCases: ['Web Development', 'Content Management', 'API Development', 'Rapid Prototyping'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
      difficulty: 'Intermediate',
      popularity: 75,
      yearCreated: 2005,
      category: 'Framework',
      developerType: ['Backend Developer', 'Python Developer', 'Web Developer']
    },
    {
      id: 'flask',
      name: 'Flask',
      description: 'Microframework Python leggero e flessibile per applicazioni web semplici.',
      useCases: ['Web Development', 'API Development', 'Prototyping', 'Small Applications'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
      difficulty: 'Beginner',
      popularity: 70,
      yearCreated: 2010,
      category: 'Framework',
      developerType: ['Backend Developer', 'Python Developer', 'API Developer']
    },
    {
      id: 'spring',
      name: 'Spring Boot',
      description: 'Framework Java per lo sviluppo di applicazioni enterprise e microservices.',
      useCases: ['Enterprise Applications', 'Microservices', 'REST APIs', 'Cloud Applications'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
      difficulty: 'Advanced',
      popularity: 75,
      yearCreated: 2002,
      category: 'Framework',
      developerType: ['Backend Developer', 'Enterprise Developer', 'Java Developer']
    },
    {
      id: 'laravel',
      name: 'Laravel',
      description: 'Framework PHP elegante per lo sviluppo web con sintassi espressiva.',
      useCases: ['Web Development', 'API Development', 'E-commerce', 'Content Management'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg',
      difficulty: 'Intermediate',
      popularity: 70,
      yearCreated: 2011,
      category: 'Framework',
      developerType: ['Backend Developer', 'PHP Developer', 'Web Developer']
    },
    {
      id: 'rails',
      name: 'Ruby on Rails',
      description: 'Framework web Ruby che enfatizza la convenzione sulla configurazione.',
      useCases: ['Web Development', 'Startup Development', 'Rapid Prototyping', 'E-commerce'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-original.svg',
      difficulty: 'Intermediate',
      popularity: 65,
      yearCreated: 2004,
      category: 'Framework',
      developerType: ['Backend Developer', 'Rails Developer', 'Startup Developer']
    },
    // Libraries & Tools
    {
      id: 'jquery',
      name: 'jQuery',
      description: 'Library JavaScript che semplifica la manipolazione del DOM e le chiamate AJAX.',
      useCases: ['DOM Manipulation', 'AJAX Requests', 'Animation', 'Cross-browser Compatibility'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg',
      difficulty: 'Beginner',
      popularity: 60,
      yearCreated: 2006,
      category: 'Library',
      developerType: ['Frontend Developer', 'Legacy Developer', 'Web Developer']
    },
    {
      id: 'bootstrap',
      name: 'Bootstrap',
      description: 'Framework CSS per lo sviluppo di interfacce responsive e moderne.',
      useCases: ['Responsive Design', 'UI Components', 'Rapid Prototyping', 'Mobile-first Design'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      difficulty: 'Beginner',
      popularity: 85,
      yearCreated: 2011,
      category: 'Library',
      developerType: ['Frontend Developer', 'UI Developer', 'Web Designer']
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      description: 'Framework CSS utility-first per la creazione di design personalizzati rapidamente.',
      useCases: ['Custom Design', 'Rapid Development', 'Component Libraries', 'Modern UI'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg',
      difficulty: 'Beginner',
      popularity: 80,
      yearCreated: 2017,
      category: 'Library',
      developerType: ['Frontend Developer', 'UI Developer', 'Designer Developer']
    },
    {
      id: 'docker',
      name: 'Docker',
      description: 'Piattaforma per lo sviluppo, spedizione e esecuzione di applicazioni in container.',
      useCases: ['Containerization', 'DevOps', 'Microservices', 'Cloud Deployment'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      difficulty: 'Intermediate',
      popularity: 85,
      yearCreated: 2013,
      category: 'Tool',
      developerType: ['DevOps Engineer', 'Backend Developer', 'Cloud Engineer']
    },
    {
      id: 'kubernetes',
      name: 'Kubernetes',
      description: 'Piattaforma open-source per l\'orchestrazione di container e microservices.',
      useCases: ['Container Orchestration', 'Microservices', 'Cloud Native', 'Scalability'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
      difficulty: 'Advanced',
      popularity: 75,
      yearCreated: 2014,
      category: 'Tool',
      developerType: ['DevOps Engineer', 'Cloud Engineer', 'Platform Engineer']
    },
    {
      id: 'git',
      name: 'Git',
      description: 'Sistema di controllo versione distribuito per il tracking delle modifiche al codice.',
      useCases: ['Version Control', 'Collaboration', 'Code Management', 'Deployment'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      difficulty: 'Beginner',
      popularity: 95,
      yearCreated: 2005,
      category: 'Tool',
      developerType: ['All Developers', 'DevOps Engineer', 'Team Lead']
    },
    {
      id: 'aws',
      name: 'AWS',
      description: 'Piattaforma cloud di Amazon per servizi di computing, storage e networking.',
      useCases: ['Cloud Computing', 'Serverless', 'Microservices', 'Big Data'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg',
      difficulty: 'Intermediate',
      popularity: 90,
      yearCreated: 2006,
      category: 'Tool',
      developerType: ['Cloud Engineer', 'DevOps Engineer', 'Backend Developer']
    },
    {
      id: 'firebase',
      name: 'Firebase',
      description: 'Piattaforma di Google per lo sviluppo di applicazioni mobile e web.',
      useCases: ['Mobile Apps', 'Real-time Database', 'Authentication', 'Hosting'],
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
      difficulty: 'Beginner',
      popularity: 75,
      yearCreated: 2011,
      category: 'Tool',
      developerType: ['Mobile Developer', 'Full Stack Developer', 'Startup Developer']
    }
  ];

  constructor(
    private router: Router,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const currentUser = this.authService.currentUser();
      if (currentUser) {
        this.selectedLanguages.set(currentUser.preferredLanguages || []);
      } else {
        this.router.navigate(['/login']);
      }
    }
  }

  get currentUser() {
    return this.authService.currentUser;
  }

  getCurrentLanguage(): ProgrammingLanguage | null {
    if (this.currentLanguageIndex() >= this.programmingLanguages.length) {
      return null;
    }
    return this.programmingLanguages[this.currentLanguageIndex()];
  }

  likeLanguage() {
    const currentLang = this.getCurrentLanguage();
    if (currentLang) {
      // Aggiungi ai linguaggi selezionati se non è già presente
      if (!this.selectedLanguages().includes(currentLang.name)) {
        this.selectedLanguages.set([...this.selectedLanguages(), currentLang.name]);
      }
      // Marca come processato
      const newProcessed = new Set(this.processedLanguages());
      newProcessed.add(currentLang.name);
      this.processedLanguages.set(newProcessed);
    }
    this.nextLanguage();
  }

  dislikeLanguage() {
    const currentLang = this.getCurrentLanguage();
    if (currentLang) {
      // Marca come processato (anche se non piace)
      const newProcessed = new Set(this.processedLanguages());
      newProcessed.add(currentLang.name);
      this.processedLanguages.set(newProcessed);
    }
    this.nextLanguage();
  }

  nextLanguage() {
    let nextIndex = this.currentLanguageIndex() + 1;
    
    // Trova il prossimo linguaggio non processato
    while (nextIndex < this.programmingLanguages.length) {
      const nextLang = this.programmingLanguages[nextIndex];
      if (!this.processedLanguages().has(nextLang.name)) {
        this.currentLanguageIndex.set(nextIndex);
        return;
      }
      nextIndex++;
    }
    
    // Se tutti i linguaggi sono stati processati, vai alla schermata di completamento
    if (nextIndex >= this.programmingLanguages.length) {
      this.saveAndNavigate();
    }
  }

  saveAndNavigate() {
    if (isPlatformBrowser(this.platformId)) {
      const currentUser = this.authService.currentUser();
      if (currentUser) {
        // Aggiorna il profilo utente con i linguaggi selezionati
        const updatedUser = {
          ...currentUser,
          preferredLanguages: this.selectedLanguages()
        };
        
        // Aggiorna via auth service
        this.authService.updateUser(updatedUser);
        
        this.router.navigate(['/profile']);
      }
    }
  }

  exitMatch() {
    // Salva i linguaggi selezionati finora prima di uscire
    if (isPlatformBrowser(this.platformId)) {
      const currentUser = this.authService.currentUser();
      if (currentUser && this.selectedLanguages().length > 0) {
        const updatedUser = {
          ...currentUser,
          preferredLanguages: this.selectedLanguages()
        };
        
        // Aggiorna via auth service
        this.authService.updateUser(updatedUser);
      }
    }
    
    // Naviga al profilo
    this.router.navigate(['/profile']);
  }

  isLanguageSelected(languageName: string): boolean {
    return this.selectedLanguages().includes(languageName);
  }

  isLanguageProcessed(languageName: string): boolean {
    return this.processedLanguages().has(languageName);
  }

  getDifficultyColor(difficulty: string): string {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getCategoryColor(category: string): string {
    switch (category) {
      case 'Language': return 'bg-blue-100 text-blue-800';
      case 'Framework': return 'bg-purple-100 text-purple-800';
      case 'Library': return 'bg-green-100 text-green-800';
      case 'Tool': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getPopularityStars(popularity: number): string {
    const stars = Math.round(popularity / 20);
    return '★'.repeat(stars) + '☆'.repeat(5 - stars);
  }

  getDeveloperType(): string {
    const selectedLanguages = this.selectedLanguages();
    const developerTypes: { [key: string]: number } = {};
    
    this.programmingLanguages.forEach(lang => {
      if (selectedLanguages.includes(lang.name)) {
        lang.developerType.forEach(type => {
          developerTypes[type] = (developerTypes[type] || 0) + 1;
        });
      }
    });

    if (Object.keys(developerTypes).length === 0) {
      return 'Developer';
    }

    // Trova il tipo più frequente
    const mostFrequent = Object.entries(developerTypes)
      .sort(([,a], [,b]) => b - a)[0][0];
    
    return mostFrequent;
  }
}
