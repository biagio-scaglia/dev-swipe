import { Component, Inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = signal('');
  password = signal('');
  errorMessage = signal('');
  successMessage = signal('');

  constructor(
    private router: Router,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  onSubmit(event: Event) {
    event.preventDefault();
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.email() || !this.password()) {
      this.errorMessage.set('Per favore compila tutti i campi');
      return;
    }

    if (isPlatformBrowser(this.platformId)) {
      if (this.authService.login(this.email(), this.password())) {
        this.successMessage.set('Login effettuato con successo!');
        
        setTimeout(() => {
          // Check if user has completed onboarding
          if (this.authService.hasCompletedOnboarding()) {
            this.router.navigate(['/profile']);
          } else {
            this.router.navigate(['/onboarding']);
          }
        }, 1500);
      } else {
        this.errorMessage.set('Email o password non corretti');
      }
    }
  }

  updateEmail(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.email.set(target.value);
    }
  }

  updatePassword(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.password.set(target.value);
    }
  }
}
