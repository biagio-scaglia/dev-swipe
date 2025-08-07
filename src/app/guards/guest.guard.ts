import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class GuestGuard implements CanActivate {
  
  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  canActivate(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const currentUser = localStorage.getItem('devswipe-current-user');
      
      if (!currentUser) {
        return true;
      } else {
        this.router.navigate(['/profile']);
        return false;
      }
    }
    return true;
  }
}
