import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

export interface AssigneeIssue {
  id: number;
  projectId: number;
  summary: string;
  description: string;
  creationDate: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assignee: string;
  assigneePhoto: string;
  status: number; // 1: TO-DO, 2: DEVELOPMENT, 3: TESTING, 4: COMPLETED
}

@Component({
  selector: 'app-assignee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './assignee-dashboard.component.html',
  styleUrls: ['./assignee-dashboard.component.css']
})
export class AssigneeDashboardComponent implements OnInit {
  currentUser = {
    name: 'Antonia Christie',
    email: 'antonia@xyz.com',
    profileImage: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png'
  };

  searchText: string = '';
  assignedIssues: AssigneeIssue[] = [];

  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAssignedIssues();
  }

  loadAssignedIssues(): void {
    this.http.get<AssigneeIssue[]>(`${this.baseUrl}/issues/assigned`).subscribe({
      next: (data) => (this.assignedIssues = data),
      error: () => {
        // Mock fallback dataset matching Image 6
        this.assignedIssues = [
          {
            id: 2,
            projectId: 1,
            summary: 'Login button not responding',
            description: 'Users report the login button does not respond on click in mobile browsers.',
            creationDate: '11-06-2025',
            priority: 'HIGH',
            assignee: 'Antonia Christie',
            assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
            status: 1
          },
          {
            id: 4,
            projectId: 1,
            summary: 'Display user balance',
            description: 'Need to show current points in account summary widget.',
            creationDate: '10-06-2025',
            priority: 'HIGH',
            assignee: 'Antonia Christie',
            assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
            status: 1
          },
          {
            id: 3,
            projectId: 1,
            summary: 'Add forgot password feature',
            description: 'Implement password reset email link with OTP validation.',
            creationDate: '10-06-2025',
            priority: 'MEDIUM',
            assignee: 'Antonia Christie',
            assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
            status: 2
          },
          {
            id: 1,
            projectId: 1,
            summary: 'Login App giving wrong message',
            description: 'Fix incorrect error string on 401 response.',
            creationDate: '16-06-2025',
            priority: 'HIGH',
            assignee: 'Antonia Christie',
            assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
            status: 4
          }
        ];
      }
    });
  }

  get filteredIssues(): AssigneeIssue[] {
    if (!this.searchText.trim()) return this.assignedIssues;

    return this.assignedIssues.filter((issue) => {
      try {
        const regex = new RegExp(this.searchText.trim(), 'i');
        return regex.test(issue.summary) || regex.test(issue.description);
      } catch {
        return (
          issue.summary.toLowerCase().includes(this.searchText.toLowerCase()) ||
          issue.description.toLowerCase().includes(this.searchText.toLowerCase())
        );
      }
    });
  }

  getIssuesByStatus(status: number): AssigneeIssue[] {
    return this.filteredIssues.filter((i) => Number(i.status) === status);
  }

  openIssueDetails(issueId: number): void {
    this.router.navigate(['/assignee/issue', issueId]);
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}