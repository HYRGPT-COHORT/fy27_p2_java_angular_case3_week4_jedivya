import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssigneeIssueDetailsComponent } from './assignee-issue-details.component';

describe('AssigneeIssueDetailsComponent', () => {
  let component: AssigneeIssueDetailsComponent;
  let fixture: ComponentFixture<AssigneeIssueDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssigneeIssueDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssigneeIssueDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
