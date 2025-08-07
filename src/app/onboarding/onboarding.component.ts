import { Component, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../services/auth.service';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.css']
})
export class OnboardingComponent implements OnInit {
  currentStep = signal(1);
  totalSteps = 4;
  
  // Form fields
  username = signal('');
  bio = signal('');
  location = signal('');
  experience = signal('');
  profileImage = signal('');
  newProfileImage = signal<File | null>(null);
  previewImage = signal('');

  // Messages
  successMessage = signal('');
  errorMessage = signal('');

  experienceLevels = [
    'Principiante',
    'Intermedio',
    'Avanzato',
    'Esperto'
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
        // Check if user has already completed onboarding
        if (this.authService.hasCompletedOnboarding()) {
          this.router.navigate(['/profile']);
          return;
        }
        
        // Pre-populate with existing data
        this.username.set(currentUser.username || '');
        this.bio.set(currentUser.bio || '');
        this.location.set(currentUser.location || '');
        this.experience.set(currentUser.experience || '');
        this.profileImage.set(currentUser.profileImage || '');
        this.previewImage.set(currentUser.profileImage || '');
      } else {
        this.router.navigate(['/login']);
      }
    }
  }

  get currentUser() {
    return this.authService.currentUser;
  }

  nextStep() {
    if (this.currentStep() < this.totalSteps) {
      this.currentStep.set(this.currentStep() + 1);
    }
  }

  prevStep() {
    if (this.currentStep() > 1) {
      this.currentStep.set(this.currentStep() - 1);
    }
  }

  onImageSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files[0]) {
      const file = target.files[0];
      this.newProfileImage.set(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewImage.set(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage() {
    this.newProfileImage.set(null);
    this.previewImage.set('');
    this.profileImage.set('');
  }

  updateUsername(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.username.set(target.value);
    }
  }

  updateBio(event: Event) {
    const target = event.target as HTMLTextAreaElement;
    if (target) {
      this.bio.set(target.value);
    }
  }

  updateLocation(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.location.set(target.value);
    }
  }

  updateExperience(event: Event) {
    const target = event.target as HTMLSelectElement;
    if (target) {
      this.experience.set(target.value);
    }
  }

  completeOnboarding() {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.username()) {
      this.errorMessage.set('Username è obbligatorio');
      return;
    }

    if (isPlatformBrowser(this.platformId)) {
      const currentUser = this.authService.currentUser();
      if (currentUser) {
        // Update user data
        const updatedUser: User = {
          ...currentUser,
          username: this.username(),
          bio: this.bio(),
          location: this.location(),
          experience: this.experience(),
          profileImage: this.previewImage() || this.profileImage(),
          onboardingCompleted: true
        };

        // Update via auth service
        this.authService.updateUser(updatedUser);
        this.authService.markOnboardingCompleted();

        this.successMessage.set('Profilo creato con successo!');
        
        setTimeout(() => {
          this.router.navigate(['/profile']);
        }, 1500);
      }
    }
  }

  skipOnboarding() {
    // Mark as completed even if skipped
    this.authService.markOnboardingCompleted();
    this.router.navigate(['/profile']);
  }

  getProgressPercentage(): number {
    return (this.currentStep() / this.totalSteps) * 100;
  }
}
