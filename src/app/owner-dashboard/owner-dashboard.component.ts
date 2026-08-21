import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

export interface Project {
  id: number;
  name: string;
  owner: string;
  startDate: string;
  endDate: string;
}

export interface Issue {
  id: number;
  projectId: number;
  summary: string;
  description: string;
  creationDate: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assignee: string;
  assigneePhoto: string;
  status: 'TO-DO' | 'DEVELOPMENT' | 'TESTING' | 'COMPLETED';
}

@Component({
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './owner-dashboard.component.html',
  styleUrls: ['./owner-dashboard.component.css']
})
export class OwnerDashboardComponent implements OnInit {
  // Current user info
  currentUser = {
    name: 'Jack Finn',
    email: 'jack@xyz.com',
    profileImage: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  };

  // Mock initial projects
  projects: Project[] = [
    {
      id: 1,
      name: 'FedEx Courier Service',
      owner: 'JACK FINN',
      startDate: '2025-05-10',
      endDate: '2025-06-17'
    },
    {
      id: 2,
      name: 'E-Commerce Portal',
      owner: 'JACK FINN',
      startDate: '2025-06-01',
      endDate: '2025-08-30'
    }
  ];

  selectedProjectId: number | null = null;
  selectedProject: Project | null = null;

  // Search and Filter controls
  searchText: string = '';
  selectedAssignee: string = 'All';
  selectedPriority: string = 'All';

  // Sample Issues
  issues: Issue[] = [
    {
      id: 11,
      projectId: 1,
      summary: 'Add delivery time estimation',
      description: 'Implement a feature to show estimated delivery time for each shipment.',
      creationDate: '10-05-2025',
      priority: 'HIGH',
      assignee: 'Agastya Murali',
      assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135768.png',
      status: 'TO-DO'
    },
    {
      id: 13,
      projectId: 1,
      summary: 'Incorrect address validation',
      description: 'System allows invalid zip code input during address entry.',
      creationDate: '10-05-2025',
      priority: 'HIGH',
      assignee: 'Naveen Kumar',
      assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
      status: 'DEVELOPMENT'
    },
    {
      id: 16,
      projectId: 1,
      summary: 'Improve lost package reporting',
      description: 'Add photo upload feature in customer reporting flow.',
      creationDate: '10-05-2025',
      priority: 'MEDIUM',
      assignee: 'Navya Sen',
      assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135823.png',
      status: 'TESTING'
    },
    {
      id: 10,
      projectId: 1,
      summary: 'Tracking numbers not updating',
      description: 'Webhook delay causes 30-min lag in updates.',
      creationDate: '17-05-2025',
      priority: 'LOW',
      assignee: 'Agastya Murali',
      assigneePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135768.png',
      status: 'COMPLETED'
    }
  ];

  assigneeOptions: string[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    if (this.projects.length > 0) {
      this.selectedProjectId = this.projects[0].id;
      this.onProjectSelect();
    }
  }

  onProjectSelect(): void {
    this.selectedProject = this.projects.find(p => p.id === Number(this.selectedProjectId)) || null;
    const projectIssues = this.issues.filter(i => i.projectId === Number(this.selectedProjectId));
    this.assigneeOptions = Array.from(new Set(projectIssues.map(i => i.assignee)));
    this.selectedAssignee = 'All';
    this.selectedPriority = 'All';
  }

  // RegEx filtering based on search text, assignee, and priority
  get filteredIssues(): Issue[] {
    if (!this.selectedProjectId) return [];

    return this.issues.filter(issue => {
      if (issue.projectId !== Number(this.selectedProjectId)) return false;

      let matchesSearch = true;
      if (this.searchText.trim()) {
        try {
          const regex = new RegExp(this.searchText.trim(), 'i');
          matchesSearch = regex.test(issue.summary) || regex.test(issue.description);
        } catch {
          matchesSearch = issue.summary.toLowerCase().includes(this.searchText.toLowerCase());
        }
      }

      const matchesAssignee = this.selectedAssignee === 'All' || issue.assignee === this.selectedAssignee;
      const matchesPriority = this.selectedPriority === 'All' || issue.priority === this.selectedPriority;

      return matchesSearch && matchesAssignee && matchesPriority;
    });
  }

  getIssuesByStatus(status: 'TO-DO' | 'DEVELOPMENT' | 'TESTING' | 'COMPLETED'): Issue[] {
    return this.filteredIssues.filter(i => i.status === status);
  }

  formatDate(dateStr?: string): string {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return dateStr;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}