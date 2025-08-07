import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LearningService } from '../services/learning.service';

@Component({
  selector: 'app-rankings',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './rankings.component.html',
  styleUrls: ['./rankings.component.css']
})
export class RankingsComponent implements OnInit {
  sortBy = 'popularity'; // 'popularity', 'growth', 'jobs', 'salary'
  sortOrder = 'desc'; // 'asc', 'desc'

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

  getRankings() {
    const rankings = this.learningService.languageRankings();
    
    // Sort based on current criteria
    return rankings.sort((a, b) => {
      let aValue = a[this.sortBy];
      let bValue = b[this.sortBy];
      
      if (this.sortOrder === 'desc') {
        return bValue - aValue;
      } else {
        return aValue - bValue;
      }
    });
  }

  changeSort(criteria: string) {
    if (this.sortBy === criteria) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = criteria;
      this.sortOrder = 'desc';
    }
  }

  getSortIcon(criteria: string): string {
    if (this.sortBy !== criteria) return '↕️';
    return this.sortOrder === 'asc' ? '↑' : '↓';
  }

  getGrowthColor(growth: number): string {
    if (growth > 2) return 'text-green-600';
    if (growth > 0) return 'text-yellow-600';
    return 'text-red-600';
  }

  getPopularityColor(popularity: number): string {
    if (popularity >= 90) return 'text-green-600';
    if (popularity >= 75) return 'text-blue-600';
    if (popularity >= 60) return 'text-yellow-600';
    return 'text-gray-600';
  }

  formatSalary(salary: number): string {
    return `$${salary.toLocaleString()}`;
  }

  formatJobs(jobs: number): string {
    if (jobs >= 1000000) {
      return `${(jobs / 1000000).toFixed(1)}M`;
    }
    if (jobs >= 1000) {
      return `${(jobs / 1000).toFixed(0)}K`;
    }
    return jobs.toString();
  }

  backToProfile() {
    this.router.navigate(['/profile']);
  }
}
