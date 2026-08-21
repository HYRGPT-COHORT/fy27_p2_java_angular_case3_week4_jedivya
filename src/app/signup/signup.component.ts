import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

export function imageUrlValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    // Allows standard URLs ending in image extensions or general web image URLs
    const pattern = /^(http|https):\/\/[^ "]+(\.(jpg|jpeg|png|webp|svg|gif)|[?&])/i;
    return pattern.test(control.value) ? null : { invalidImageUrl: true };
  };
}


@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/^[a-zA-Z ]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      profileImage: ['', [Validators.required, imageUrlValidator]],
      role: ['', Validators.required]
    });
  }

  // Helper getters for clean template validation checks
  get name() { return this.signupForm.get('name'); }
  get email() { return this.signupForm.get('email'); }
  get password() { return this.signupForm.get('password'); }
  get profileImage() { return this.signupForm.get('profileImage'); }
  get role() { return this.signupForm.get('role'); }

  onSignup(): void {
    if (this.signupForm.invalid) return;

    this.loading = true;
    this.errorMessage = '';

    const newUser = this.signupForm.value;

    // Persist registered user list in localStorage for prototype testing
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    existingUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));

    setTimeout(() => {
      this.loading = false;
      this.router.navigate(['/login']);
    }, 500);
  }
}