import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './signup/signup.component';
import { OwnerDashboardComponent } from './owner-dashboard/owner-dashboard.component';
import { CreateProjectComponent } from './components/create-project/create-project.component';
import { CreateIssueComponent } from './components/create-issue/create-issue.component';
import { OwnerIssueDetailComponent } from './components/owner-issue-detail/owner-issue-detail.component';
import { EditIssueComponent } from './components/edit-issue/edit-issue.component';
import { AssigneeDashboardComponent } from './components/assignee-dashboard/assignee-dashboard.component';
import { AssigneeIssueDetailsComponent } from './components/assignee-issue-details/assignee-issue-details.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  // Project Owner Routes
  {
    path: 'owner-dashboard',
    component: OwnerDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'Project Owner' }
  },
  {
    path: 'create-project',
    component: CreateProjectComponent,
    canActivate: [authGuard],
    data: { role: 'Project Owner' }
  },
  {
    path: 'create-issue',
    component: CreateIssueComponent,
    canActivate: [authGuard],
    data: { role: 'Project Owner' }
  },
  {
    path: 'owner/issue/:id',
    component: OwnerIssueDetailComponent,
    canActivate: [authGuard],
    data: { role: 'Project Owner' }
  },
  {
    path: 'owner/edit-issue/:id',
    component: EditIssueComponent,
    canActivate: [authGuard],
    data: { role: 'Project Owner' }
  },

  // Assignee Routes
  {
    path: 'assignee-dashboard',
    component: AssigneeDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'Assignee' }
  },
  {
    path: 'assignee/issue/:id',
    component: AssigneeIssueDetailsComponent,
    canActivate: [authGuard],
    data: { role: 'Assignee' }
  },

  // Fallback wildcard
  { path: '**', redirectTo: 'login' }
];