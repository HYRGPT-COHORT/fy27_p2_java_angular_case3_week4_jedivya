import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-edit-issue',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './edit-issue.component.html',
  styleUrls: ['./edit-issue.component.css']
})
export class EditIssueComponent implements OnInit {
  editForm!: FormGroup;
  issueId!: string;
  isSubmitting: boolean = false;
  serverError: string | null = null;
  initialValues: any = null;

  currentUser = {
    name: 'Jack Finn',
    email: 'jack@xyz.com',
    profileImage: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  };

  projects = ['FedEx Courier Service', 'E-Commerce Portal'];
  types = ['TASK', 'BUG', 'FEATURE'];
  priorities = ['LOW', 'MEDIUM', 'HIGH'];
  assignees = ['Agastya Murali', 'Naveen Kumar', 'Navya Sen', 'Antonia Christie'];
  statuses = ['TO_DO', 'IN_PROGRESS', 'DONE'];

  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.issueId = this.route.snapshot.paramMap.get('id') || '11';

    this.editForm = this.fb.group({
      summary: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      project: ['', Validators.required],
      type: ['', Validators.required],
      priority: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      assignee: ['', Validators.required],
      sprint: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]*$/)]],
      status: ['', Validators.required],
      tags: [''],
      storyPoint: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]*$/)]]
    });

    this.loadIssueData();
  }

  get summary() { return this.editForm.get('summary'); }
  get project() { return this.editForm.get('project'); }
  get type() { return this.editForm.get('type'); }
  get priority() { return this.editForm.get('priority'); }
  get description() { return this.editForm.get('description'); }
  get assignee() { return this.editForm.get('assignee'); }
  get sprint() { return this.editForm.get('sprint'); }
  get status() { return this.editForm.get('status'); }
  get storyPoint() { return this.editForm.get('storyPoint'); }

  loadIssueData(): void {
    this.http.get<any>(`${this.baseUrl}/issues/${this.issueId}`).subscribe({
      next: (data) => {
        this.editForm.patchValue(data);
        this.initialValues = this.editForm.value;
      },
      error: () => {
        const mockData = {
          summary: 'Add delivery time estimation',
          project: 'FedEx Courier Service',
          type: 'TASK',
          priority: 'MEDIUM',
          description: 'Implement a feature to show estimated delivery time for each shipment.',
          assignee: 'Agastya Murali',
          sprint: 2,
          status: 'TO_DO',
          tags: '#delivery #feature',
          storyPoint: 5
        };
        this.editForm.patchValue(mockData);
        this.initialValues = mockData;
      }
    });
  }

  onSubmit(): void {
    if (this.editForm.invalid) return;

    this.isSubmitting = true;
    this.serverError = null;

    this.http.put(`${this.baseUrl}/issues/${this.issueId}`, this.editForm.value).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/owner/issue', this.issueId]);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.router.navigate(['/owner/issue', this.issueId]);
      }
    });
  }

  onReset(): void {
    if (this.initialValues) {
      this.editForm.reset(this.initialValues);
    }
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
