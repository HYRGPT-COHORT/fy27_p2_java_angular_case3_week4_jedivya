import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerIssueDetailComponent } from './owner-issue-detail.component';

describe('OwnerIssueDetailComponent', () => {
  let component: OwnerIssueDetailComponent;
  let fixture: ComponentFixture<OwnerIssueDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnerIssueDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnerIssueDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
