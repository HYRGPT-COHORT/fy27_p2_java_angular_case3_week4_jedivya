import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IssueTrackerService {
  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/projects`);
  }

  createProject(project: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/projects`, project);
  }

  getIssues(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/issues`);
  }

  getIssueById(id: string | number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/issues/${id}`);
  }

  getAssignedIssues(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/issues/assigned`);
  }

  createIssue(issue: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/issues`, issue);
  }

  updateIssue(id: string | number, issue: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/issues/${id}`, issue);
  }

  updateIssueStatus(id: string | number, status: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/issues/${id}/status`, { status });
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/users`);
  }
}