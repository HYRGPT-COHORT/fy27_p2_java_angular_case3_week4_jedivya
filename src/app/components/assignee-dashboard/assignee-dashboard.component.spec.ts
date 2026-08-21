import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssigneeDashboardComponent } from './assignee-dashboard.component';

describe('AssigneeDashboardComponent', () => {
  let component: AssigneeDashboardComponent;
  let fixture: ComponentFixture<AssigneeDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssigneeDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssigneeDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
