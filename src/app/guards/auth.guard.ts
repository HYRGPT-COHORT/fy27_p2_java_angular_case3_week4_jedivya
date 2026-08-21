import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userJson = localStorage.getItem('currentUser');

  if (!userJson) {
    router.navigate(['/login']);
    return false;
  }

  const user = JSON.parse(userJson);
  const expectedRole = route.data?.['role'];

  if (expectedRole && user.role !== expectedRole) {
    // If role doesn't match, redirect to their proper dashboard
    if (user.role === 'Project Owner' || user.role === 'OWNER') {
      router.navigate(['/owner-dashboard']);
    } else {
      router.navigate(['/assignee-dashboard']);
    }
    return false;
  }

  return true;
};
