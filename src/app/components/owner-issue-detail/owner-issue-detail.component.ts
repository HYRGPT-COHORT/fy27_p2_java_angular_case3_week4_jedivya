import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-owner-issue-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './owner-issue-detail.component.html',
  styleUrls: ['./owner-issue-detail.component.css']
})
export class OwnerIssueDetailComponent implements OnInit {
  currentUser = {
    name: 'Jack Finn',
    email: 'jack@xyz.com',
    profileImage: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  };

  issue: any = null;
  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const issueId = this.route.snapshot.paramMap.get('id') || '11';
    this.fetchIssue(issueId);
  }

  fetchIssue(id: string): void {
    this.http.get<any>(`${this.baseUrl}/issues/${id}`).subscribe({
      next: (data) => (this.issue = data),
      error: () => {
        // Fallback mock item matching Image 5
        this.issue = {
          id: id,
          summary: 'Add delivery time estimation',
          description: 'Implement a feature to show estimated delivery time for each shipment.',
          type: 'TASK',
          priority: 'MEDIUM',
          assignee: 'Agastya Murali',
          sprint: 2,
          storyPoint: 5,
          tags: '#delivery #feature',
          status: 'TO_DO',
          createdDate: '10-05-2025',
          lastUpdated: '10-05-2025 | 09:30'
        };
      }
    });
  }

  onEdit(): void {
    this.router.navigate(['/owner/edit-issue', this.issue.id]);
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}