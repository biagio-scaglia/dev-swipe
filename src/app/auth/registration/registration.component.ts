import { Component, Inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  email = signal('');
  username = signal('');
  password = signal('');
  confirmPassword = signal('');
  preferredLanguages = signal<string[]>([]);

  languages = [
    'JavaScript',
    'TypeScript',
    'Python',
    'Java',
    'C#',
    'PHP',
    'C++',
    'Ruby',
    'Go',
    'Swift',
    'Kotlin',
    'Rust'
  ];

  errorMessage = signal('');
  successMessage = signal('');

  constructor(
    private router: Router,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  toggleLanguage(language: string) {
    const current = this.preferredLanguages();
    if (current.includes(language)) {
      this.preferredLanguages.set(current.filter(l => l !== language));
    } else {
      this.preferredLanguages.set([...current, language]);
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();
    this.errorMessage.set('');
    this.successMessage.set('');

    // Validazioni
    if (!this.email() || !this.username() || !this.password()) {
      this.errorMessage.set('Per favore compila tutti i campi obbligatori');
      return;
    }

    if (this.password() !== this.confirmPassword()) {
      this.errorMessage.set('Le password non coincidono');
      return;
    }

    if (this.preferredLanguages().length === 0) {
      this.errorMessage.set('Seleziona almeno un linguaggio di programmazione');
      return;
    }

    // Usa il servizio di autenticazione
    if (isPlatformBrowser(this.platformId)) {
      const userData: User = {
        email: this.email(),
        username: this.username(),
        password: this.password(),
        preferredLanguages: this.preferredLanguages()
      };

      if (this.authService.register(userData)) {
        this.successMessage.set('Registrazione completata con successo!');
        
        setTimeout(() => {
          this.router.navigate(['/onboarding']);
        }, 2000);
      } else {
        this.errorMessage.set('Un account con questa email esiste già');
      }
    }
  }

  updateEmail(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.email.set(target.value);
    }
  }

  updateUsername(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.username.set(target.value);
    }
  }

  updatePassword(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.password.set(target.value);
    }
  }

  updateConfirmPassword(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.confirmPassword.set(target.value);
    }
  }
}