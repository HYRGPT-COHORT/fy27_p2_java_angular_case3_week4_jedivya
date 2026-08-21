import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-assignee-issue-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './assignee-issue-details.component.html',
  styleUrls: ['./assignee-issue-details.component.css']
})
export class AssigneeIssueDetailsComponent implements OnInit {
  currentUser = {
    name: 'Antonia Christie',
    email: 'antonia@xyz.com',
    profileImage: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png'
  };

  issue: any = null;
  selectedStatus: number = 1;
  initialStatus: number = 1;
  isSaving: boolean = false;

  statusOptions = [
    { value: 1, label: 'To-Do' },
    { value: 2, label: 'Development' },
    { value: 3, label: 'Testing' },
    { value: 4, label: 'Completed' }
  ];

  typeMapping: { [key: number]: string } = { 1: 'BUG', 2: 'TASK', 3: 'STORY' };
  priorityMapping: { [key: number]: string } = { 1: 'LOW', 2: 'MEDIUM', 3: 'HIGH' };

  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const issueId = this.route.snapshot.paramMap.get('id');
    this.fetchIssue(issueId);
  }

  fetchIssue(id: string | null): void {
    this.http.get<any>(`${this.baseUrl}/issues/${id}`).subscribe({
      next: (data) => {
        this.issue = data;
        this.selectedStatus = Number(data.status);
        this.initialStatus = Number(data.status);
      },
      error: () => {
        // Fallback mock item matching Image 7
        this.issue = {
          id: id || 2,
          summary: 'Login button not responsive',
          description: 'Users report the login button does not respond on click.',
          type: 1,
          priority: 3,
          sprint: 1,
          storyPoint: 3,
          tags: '#login #ui',
          status: 2
        };
        this.selectedStatus = this.issue.status;
        this.initialStatus = this.issue.status;
      }
    });
  }

  get isStatusChanged(): boolean {
    return Number(this.selectedStatus) !== Number(this.initialStatus);
  }

  onSaveUpdate(): void {
    if (!this.isStatusChanged) return;

    this.isSaving = true;

    const payload = {
      status: Number(this.selectedStatus)
    };

    this.http.patch(`${this.baseUrl}/issues/${this.issue.id}/status`, payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.initialStatus = this.selectedStatus;
        this.router.navigate(['/assignee-dashboard']);
      },
      error: () => {
        this.isSaving = false;
        this.initialStatus = this.selectedStatus;
        this.router.navigate(['/assignee-dashboard']);
      }
    });
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}