import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface User {
  email: string;
  username: string;
  password: string;
  preferredLanguages: string[];
  profileImage?: string;
  bio?: string;
  location?: string;
  experience?: string;
  onboardingCompleted?: boolean;
  // Nuovi campi per la piattaforma di apprendimento
  githubUrl?: string;
  linkedinUrl?: string;
  learningProgress?: { [language: string]: LearningProgress };
  completedTutorials?: string[];
  totalStudyTime?: number; // in minuti
  streakDays?: number;
  lastStudyDate?: string;
  achievements?: Achievement[];
}

export interface LearningProgress {
  language: string;
  currentLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  completedLessons: number;
  totalLessons: number;
  studyTime: number; // in minuti
  lastStudied: string;
  quizScore: number; // percentuale
  projectsCompleted: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
  category: 'learning' | 'streak' | 'project' | 'social';
}

export interface Tutorial {
  id: string;
  language: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: number; // in minuti
  lessons: Lesson[];
  category: string;
  tags: string[];
  rating: number;
  studentsCount: number;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  duration: number; // in minuti
  videoUrl?: string;
  exercises: Exercise[];
  order: number;
}

export interface Exercise {
  id: string;
  type: 'multiple-choice' | 'coding' | 'fill-blank';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  codeSnippet?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSignal = signal<User | null>(null);
  private isLoggedInSignal = signal<boolean>(false);

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.checkAuthStatus();
  }

  get currentUser() {
    return this.currentUserSignal;
  }

  get isLoggedIn() {
    return this.isLoggedInSignal;
  }

  private checkAuthStatus(): void {
    if (isPlatformBrowser(this.platformId)) {
      const userData = localStorage.getItem('devswipe-current-user');
      if (userData) {
        try {
          const user = JSON.parse(userData);
          this.currentUserSignal.set(user);
          this.isLoggedInSignal.set(true);
        } catch (error) {
          this.logout();
        }
      }
    }
  }

  login(email: string, password: string): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;
    
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem('devswipe-current-user', JSON.stringify(user));
      this.currentUserSignal.set(user);
      this.isLoggedInSignal.set(true);
      return true;
    }
    return false;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('devswipe-current-user');
    }
    this.currentUserSignal.set(null);
    this.isLoggedInSignal.set(false);
    this.router.navigate(['/login']);
  }

  register(user: User): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;
    
    const users = this.getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === user.email)) {
      return false;
    }

    users.push(user);
    localStorage.setItem('devswipe-users', JSON.stringify(users));
    return true;
  }

  updateUser(updatedUser: User): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    const users = this.getUsers();
    const index = users.findIndex(u => u.email === updatedUser.email);
    
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem('devswipe-users', JSON.stringify(users));
      localStorage.setItem('devswipe-current-user', JSON.stringify(updatedUser));
      this.currentUserSignal.set(updatedUser);
    }
  }

  hasCompletedOnboarding(): boolean {
    const currentUser = this.currentUserSignal();
    return currentUser?.onboardingCompleted === true;
  }

  markOnboardingCompleted(): void {
    const currentUser = this.currentUserSignal();
    if (currentUser) {
      const updatedUser = { ...currentUser, onboardingCompleted: true };
      this.updateUser(updatedUser);
    }
  }

  private getUsers(): User[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    
    const usersData = localStorage.getItem('devswipe-users');
    return usersData ? JSON.parse(usersData) : [];
  }
}
