import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyCandidateComponent } from './modify-candidate.component';

describe('ModifyCandidateComponent', () => {
  let component: ModifyCandidateComponent;
  let fixture: ComponentFixture<ModifyCandidateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyCandidateComponent]
    });
    fixture = TestBed.createComponent(ModifyCandidateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
