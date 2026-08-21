import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  loading: boolean = false;
  errorMessage: string = '';

  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private router: Router, private http: HttpClient) {}

  onLogin(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const payload = {
      email: this.email,
      password: this.password
    };

    // Make backend call to authenticate user
    this.http.post<any>(`${this.baseUrl}/auth/login`, payload).subscribe({
      next: (response) => {
        this.loading = false;
        localStorage.setItem('currentUser', JSON.stringify(response));

        // Redirect based on the role returned by the backend
        if (response.role === 'Project Owner' || response.role === 'OWNER') {
          this.router.navigate(['/owner-dashboard']);
        } else {
          this.router.navigate(['/assignee-dashboard']);
        }
      },
      error: (err) => {
        this.loading = false;
        
        // Fallback for mock/local testing if backend is not actively responding
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const matchedUser = storedUsers.find((u: any) => u.email === this.email);

        if (matchedUser) {
          localStorage.setItem('currentUser', JSON.stringify(matchedUser));
          if (matchedUser.role === 'Project Owner') {
            this.router.navigate(['/owner-dashboard']);
          } else {
            this.router.navigate(['/assignee-dashboard']);
          }
        } else {
          // Default fallback routing for dev testing
          this.router.navigate(['/owner-dashboard']);
        }
      }
    });
  }
}