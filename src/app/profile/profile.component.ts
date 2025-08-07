import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LearningService } from '../services/learning.service';

interface ProgrammingLanguage {
  id: string;
  name: string;
  category: 'Language' | 'Framework' | 'Library' | 'Tool';
  developerType: string[];
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  Object = Object;

  constructor(
    private router: Router,
    private authService: AuthService,
    private learningService: LearningService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.authService.isLoggedIn()) {
        this.router.navigate(['/login']);
      }
    }
  }

  get currentUser() {
    return this.authService.currentUser;
  }

  get isLoggedIn() {
    return this.authService.isLoggedIn;
  }

  logout() {
    this.authService.logout();
  }

  editProfile() {
    this.router.navigate(['/profile/edit']);
  }

  getLanguageBadgeColor(language: string): string {
    const colors = [
      'bg-blue-100 text-blue-800',
      'bg-green-100 text-green-800',
      'bg-purple-100 text-purple-800',
      'bg-yellow-100 text-yellow-800',
      'bg-red-100 text-red-800',
      'bg-indigo-100 text-indigo-800',
      'bg-pink-100 text-pink-800',
      'bg-gray-100 text-gray-800'
    ];
    return colors[Math.abs(language.length) % colors.length];
  }

  getPreferredLanguages(): string[] {
    return this.currentUser()?.preferredLanguages || [];
  }

  getDeveloperType(): string {
    const selectedLanguages = this.getPreferredLanguages();
    const developerTypes: { [key: string]: number } = {};
    
    // Define language categories and their developer types
    const languageMap: { [key: string]: ProgrammingLanguage } = {
      'JavaScript': { id: 'js', name: 'JavaScript', category: 'Language', developerType: ['Frontend Developer', 'Full Stack Developer', 'Web Developer'] },
      'TypeScript': { id: 'ts', name: 'TypeScript', category: 'Language', developerType: ['Frontend Developer', 'Full Stack Developer', 'Enterprise Developer'] },
      'Python': { id: 'py', name: 'Python', category: 'Language', developerType: ['Data Scientist', 'ML Engineer', 'Backend Developer', 'DevOps Engineer'] },
      'Java': { id: 'java', name: 'Java', category: 'Language', developerType: ['Backend Developer', 'Android Developer', 'Enterprise Developer'] },
      'C#': { id: 'csharp', name: 'C#', category: 'Language', developerType: ['Game Developer', 'Windows Developer', 'Backend Developer'] },
      'PHP': { id: 'php', name: 'PHP', category: 'Language', developerType: ['Backend Developer', 'WordPress Developer', 'CMS Developer'] },
      'C++': { id: 'cpp', name: 'C++', category: 'Language', developerType: ['System Developer', 'Game Developer', 'Embedded Developer'] },
      'Ruby': { id: 'ruby', name: 'Ruby', category: 'Language', developerType: ['Backend Developer', 'Rails Developer', 'Startup Developer'] },
      'Go': { id: 'go', name: 'Go', category: 'Language', developerType: ['Backend Developer', 'DevOps Engineer', 'Cloud Developer'] },
      'Swift': { id: 'swift', name: 'Swift', category: 'Language', developerType: ['iOS Developer', 'Mobile Developer', 'Apple Developer'] },
      'Kotlin': { id: 'kotlin', name: 'Kotlin', category: 'Language', developerType: ['Android Developer', 'Backend Developer', 'Mobile Developer'] },
      'Rust': { id: 'rust', name: 'Rust', category: 'Language', developerType: ['System Developer', 'Embedded Developer', 'Performance Developer'] },
      'React': { id: 'react', name: 'React', category: 'Framework', developerType: ['Frontend Developer', 'React Developer', 'UI/UX Developer'] },
      'Angular': { id: 'angular', name: 'Angular', category: 'Framework', developerType: ['Frontend Developer', 'Angular Developer', 'Enterprise Developer'] },
      'Vue.js': { id: 'vue', name: 'Vue.js', category: 'Framework', developerType: ['Frontend Developer', 'Vue Developer', 'UI Developer'] },
      'Node.js': { id: 'nodejs', name: 'Node.js', category: 'Framework', developerType: ['Backend Developer', 'Full Stack Developer', 'API Developer'] },
      'Express.js': { id: 'express', name: 'Express.js', category: 'Framework', developerType: ['Backend Developer', 'API Developer', 'Full Stack Developer'] },
      'Django': { id: 'django', name: 'Django', category: 'Framework', developerType: ['Backend Developer', 'Python Developer', 'Web Developer'] },
      'Flask': { id: 'flask', name: 'Flask', category: 'Framework', developerType: ['Backend Developer', 'Python Developer', 'API Developer'] },
      'Spring Boot': { id: 'spring', name: 'Spring Boot', category: 'Framework', developerType: ['Backend Developer', 'Enterprise Developer', 'Java Developer'] },
      'Laravel': { id: 'laravel', name: 'Laravel', category: 'Framework', developerType: ['Backend Developer', 'PHP Developer', 'Web Developer'] },
      'Ruby on Rails': { id: 'rails', name: 'Ruby on Rails', category: 'Framework', developerType: ['Backend Developer', 'Rails Developer', 'Startup Developer'] },
      'jQuery': { id: 'jquery', name: 'jQuery', category: 'Library', developerType: ['Frontend Developer', 'Legacy Developer', 'Web Developer'] },
      'Bootstrap': { id: 'bootstrap', name: 'Bootstrap', category: 'Library', developerType: ['Frontend Developer', 'UI Developer', 'Web Designer'] },
      'Tailwind CSS': { id: 'tailwind', name: 'Tailwind CSS', category: 'Library', developerType: ['Frontend Developer', 'UI Developer', 'Designer Developer'] },
      'Docker': { id: 'docker', name: 'Docker', category: 'Tool', developerType: ['DevOps Engineer', 'Backend Developer', 'Cloud Engineer'] },
      'Kubernetes': { id: 'kubernetes', name: 'Kubernetes', category: 'Tool', developerType: ['DevOps Engineer', 'Cloud Engineer', 'Platform Engineer'] },
      'Git': { id: 'git', name: 'Git', category: 'Tool', developerType: ['All Developers', 'DevOps Engineer', 'Team Lead'] },
      'AWS': { id: 'aws', name: 'AWS', category: 'Tool', developerType: ['Cloud Engineer', 'DevOps Engineer', 'Backend Developer'] },
      'Firebase': { id: 'firebase', name: 'Firebase', category: 'Tool', developerType: ['Mobile Developer', 'Full Stack Developer', 'Startup Developer'] }
    };
    
    selectedLanguages.forEach(lang => {
      const languageInfo = languageMap[lang];
      if (languageInfo) {
        languageInfo.developerType.forEach(type => {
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

  getCategoryStats(): { [key: string]: number } {
    const selectedLanguages = this.getPreferredLanguages();
    const categories: { [key: string]: number } = {};
    
    const languageMap: { [key: string]: string } = {
      'JavaScript': 'Language', 'TypeScript': 'Language', 'Python': 'Language', 'Java': 'Language',
      'C#': 'Language', 'PHP': 'Language', 'C++': 'Language', 'Ruby': 'Language', 'Go': 'Language',
      'Swift': 'Language', 'Kotlin': 'Language', 'Rust': 'Language', 'React': 'Framework',
      'Angular': 'Framework', 'Vue.js': 'Framework', 'Node.js': 'Framework', 'Express.js': 'Framework',
      'Django': 'Framework', 'Flask': 'Framework', 'Spring Boot': 'Framework', 'Laravel': 'Framework',
      'Ruby on Rails': 'Framework', 'jQuery': 'Library', 'Bootstrap': 'Library', 'Tailwind CSS': 'Library',
      'Docker': 'Tool', 'Kubernetes': 'Tool', 'Git': 'Tool', 'AWS': 'Tool', 'Firebase': 'Tool'
    };
    
    selectedLanguages.forEach(lang => {
      const category = languageMap[lang] || 'Other';
      categories[category] = (categories[category] || 0) + 1;
    });
    
    return categories;
  }

  // Nuovi metodi per le funzionalità di apprendimento
  getStudyStats() {
    const user = this.currentUser();
    return user ? this.learningService.getStudyStats(user) : null;
  }

  getAchievements() {
    const user = this.currentUser();
    return user?.achievements || [];
  }

  getLearningProgress() {
    const user = this.currentUser();
    return user?.learningProgress || {};
  }

  getLanguageRankings() {
    return this.learningService.languageRankings();
  }

  getTutorialsByLanguage(language: string) {
    return this.learningService.getTutorialsByLanguage(language);
  }

  startTutorial(tutorialId: string) {
    this.router.navigate(['/tutorial', tutorialId]);
  }

  viewRankings() {
    this.router.navigate(['/rankings']);
  }

  editSocialProfiles() {
    this.router.navigate(['/profile/edit']);
  }

  formatStudyTime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  }

  getProgressPercentage(progress: any): number {
    if (!progress || progress.totalLessons === 0) return 0;
    return Math.round((progress.completedLessons / progress.totalLessons) * 100);
  }

  getLevelColor(level: string): string {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
}

