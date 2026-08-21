import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.css']
})
export class CreateProjectComponent implements OnInit {
  projectForm!: FormGroup;
  isSubmitting: boolean = false;
  serverError: string | null = null;

  currentUser = {
    name: 'Jack Finn',
    email: 'jack@xyz.com',
    profileImage: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  };

  
  projectOwners: { id: number; name: string }[] = [];

  private readonly gatewayUrl = 'http://localhost:8080/api';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.projectForm = this.fb.group({
      projectName: ['', [Validators.required, Validators.maxLength(150), Validators.pattern(/^[a-zA-Z0-9\s\-/\.]+$/)]],
      projectOwnerId: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required]
    }, { validators: this.dateRangeValidator });

    this.fetchOwners();
  }

  fetchOwners(): void {
    this.http.get<any[]>(`${this.gatewayUrl}/users`).subscribe({
      next: (users) => {
        if (users && users.length > 0) {
          this.projectOwners = users.map(u => ({ id: u.id || u.userId, name: u.name || u.fullName }));
        } else {
          this.projectOwners = [{ id: 1, name: 'Jack Finn' }];
        }
      },
      error: () => {
        this.projectOwners = [{ id: 1, name: 'Jack Finn' }];
      }
    });
  }

  dateRangeValidator(group: FormGroup): { [key: string]: boolean } | null {
    const start = group.get('startDate')?.value;
    const end = group.get('endDate')?.value;
    if (start && end && new Date(end) < new Date(start)) {
      return { invalidDateRange: true };
    }
    return null;
  }

  get projectName() { return this.projectForm.get('projectName'); }
  get projectOwnerId() { return this.projectForm.get('projectOwnerId'); }
  get startDate() { return this.projectForm.get('startDate'); }
  get endDate() { return this.projectForm.get('endDate'); }

  private formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  }

onSubmit(): void {
  if (this.projectForm.invalid) return;

  this.isSubmitting = true;
  this.serverError = null;

  const val = this.projectForm.value;

  const formatToYMD = (d: any) => {
    const dateObj = new Date(d);
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const payload = {
    projectName: val.projectName.trim(),
    productOwner: Number(val.projectOwnerId) || 1,
    startDate: formatToYMD(val.startDate),
    endDate: formatToYMD(val.endDate)
  };

  this.http.post<any>('http://localhost:8080/api/projects', payload).subscribe({
    next: (createdProject) => {
      this.isSubmitting = false;
      // Pass the new project ID as a query param so dashboard selects it immediately
      const newId = createdProject?.id || createdProject?.projectId;
      if (newId) {
        this.router.navigate(['/owner-dashboard'], { queryParams: { projectId: newId } });
      } else {
        this.router.navigate(['/owner-dashboard']);
      }
    },
    error: (err) => {
      this.isSubmitting = false;
      console.error('API Error:', err);
      this.serverError = err.error?.message || 'Server error occurred while creating project.';
    }
  });
}

  

  onReset(): void {
    this.projectForm.reset();
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
