import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

function isPrime(num: number): boolean {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
}

function primeNumberValidator(
  control: AbstractControl
): ValidationErrors | null {
  if (!control.value) return null;

  const num = Number(control.value);

  return isNaN(num) || !isPrime(num)
    ? { notPrime: true }
    : null;
}

@Component({
  selector: 'app-create-issue',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './create-issue.component.html',
  styleUrls: ['./create-issue.component.css']
})
export class CreateIssueComponent implements OnInit {

  issueForm!: FormGroup;
  isSubmitting = false;
  serverError: string | null = null;
  currentUser: any = null;
  projectsList: any[] = [];
  assigneesList: any[] = [];

  private readonly gatewayUrl = 'http://localhost:8080/api';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {

    // Get currently logged-in user from localStorage
    const storedUser = localStorage.getItem('currentUser');

    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
    }

    this.issueForm = this.fb.group({

      summary: [
        '',
        [
          Validators.required,
          Validators.maxLength(150),
          Validators.pattern(/^[a-zA-Z0-9\s\-/\.]+$/)
        ]
      ],

      type: [
        '',
        Validators.required
      ],

      projectId: [
        '',
        Validators.required
      ],

      priority: [
        '',
        Validators.required
      ],

      description: [
        '',
        Validators.maxLength(500)
      ],

      assignee: [
        '',
        Validators.required
      ],

      tags: [
        '',
        Validators.maxLength(100)
      ],

      sprint: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]+$/)
        ]
      ],

      storyPoints: [
        '',
        [
          Validators.required,
          primeNumberValidator
        ]
      ]

    });

    this.fetchProjects();

    this.fetchAssignees();
  }


  get summary() {
    return this.issueForm.get('summary');
  }

  get type() {
    return this.issueForm.get('type');
  }

  get projectId() {
    return this.issueForm.get('projectId');
  }

  get priority() {
    return this.issueForm.get('priority');
  }

  get assignee() {
    return this.issueForm.get('assignee');
  }

  get sprint() {
    return this.issueForm.get('sprint');
  }

  get storyPoints() {
    return this.issueForm.get('storyPoints');
  }

  get tags() {
    return this.issueForm.get('tags');
  }

  get description() {
    return this.issueForm.get('description');
  }

  fetchProjects(): void {

    this.http
      .get<any[]>(`${this.gatewayUrl}/projects`)
      .subscribe({

        next: (data) => {

          this.projectsList = data || [];

        },

        error: (err) => {

          console.error(
            'Failed to fetch projects from database:',
            err
          );

        }

      });
  }


  fetchAssignees(): void {

    this.http
      .get<any[]>(`${this.gatewayUrl}/users`)
      .subscribe({

        next: (data) => {

          this.assigneesList = (data || []).map(u => ({

            id: Number(u.id || u.userId),

            name:
              u.name ||
              u.fullName ||
              u.username

          }));

        },

        error: (err) => {

          console.error(
            'Failed to fetch users from database:',
            err
          );

        }

      });
  }


  onSubmit(): void {

    if (this.issueForm.invalid) {

      this.issueForm.markAllAsTouched();

      return;
    }

    this.isSubmitting = true;

    this.serverError = null;

    const val = this.issueForm.value;

    const nowIso = new Date().toISOString();

    const payload = {

      summary: val.summary.trim(),
      type: val.type,
      projectId: Number(val.projectId),

      priority: val.priority,

      description: val.description || '',

      assignee: Number(val.assignee),
      owner: Number(this.currentUser?.id || 1),
      createdBy: Number(this.currentUser?.id || 1),
      status: 'Pending',
      storyPoint: Number(val.storyPoints),
      comments: '',

      createdDate: nowIso,

      lastUpdatedDate: nowIso

    };

    console.log(
      'Sending exact Swagger issue payload:',
      payload
    );

    this.http
      .post(
        `${this.gatewayUrl}/issues`,
        payload
      )
      .subscribe({

        next: () => {

          this.isSubmitting = false;

          this.router.navigate(
            ['/owner-dashboard'],
            {
              queryParams: {
                projectId: val.projectId
              }
            }
          );

        },

        error: (err) => {

          this.isSubmitting = false;

          console.error(
            'Issue creation error response:',
            err
          );

          this.serverError =
            err.error?.message ||
            err.error?.error ||
            'Bad Request: Unable to create issue.';

        }

      });
  }


  onReset(): void {

    this.issueForm.reset();

  }


  logout(): void {

    localStorage.removeItem('currentUser');

    this.router.navigate(['/login']);

  }

}