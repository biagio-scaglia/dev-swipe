import { Component, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../services/auth.service';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile-edit.component.html',
  styleUrls: ['./profile-edit.component.css']
})
export class ProfileEditComponent implements OnInit {
  // Form fields
  username = signal('');
  email = signal('');
  bio = signal('');
  location = signal('');
  experience = signal('');
  githubUrl = signal('');
  linkedinUrl = signal('');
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
        // Populate form fields
        this.username.set(currentUser.username || '');
        this.email.set(currentUser.email || '');
        this.bio.set(currentUser.bio || '');
        this.location.set(currentUser.location || '');
        this.experience.set(currentUser.experience || '');
        this.githubUrl.set(currentUser.githubUrl || '');
        this.linkedinUrl.set(currentUser.linkedinUrl || '');
        this.profileImage.set(currentUser.profileImage || '');
        this.previewImage.set(currentUser.profileImage || '');
      } else {
        this.router.navigate(['/login']);
      }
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

  onSubmit(event: Event) {
    event.preventDefault();
    this.successMessage.set('');
    this.errorMessage.set('');

    if (!this.username() || !this.email()) {
      this.errorMessage.set('Username ed email sono obbligatori');
      return;
    }

    if (isPlatformBrowser(this.platformId)) {
      const currentUser = this.authService.currentUser();
      if (currentUser) {
        // Update user data
        const updatedUser: User = {
          ...currentUser,
          username: this.username(),
          email: this.email(),
          bio: this.bio(),
          location: this.location(),
          experience: this.experience(),
          githubUrl: this.githubUrl(),
          linkedinUrl: this.linkedinUrl(),
          profileImage: this.previewImage() || this.profileImage()
        };

        // Update via auth service
        this.authService.updateUser(updatedUser);

        this.successMessage.set('Profilo aggiornato con successo!');
        
        setTimeout(() => {
          this.router.navigate(['/profile']);
        }, 1500);
      }
    }
  }

  updateUsername(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.username.set(target.value);
    }
  }

  updateEmail(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.email.set(target.value);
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

  updateGithubUrl(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.githubUrl.set(target.value);
    }
  }

  updateLinkedinUrl(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target) {
      this.linkedinUrl.set(target.value);
    }
  }

  cancel() {
    this.router.navigate(['/profile']);
  }
}
