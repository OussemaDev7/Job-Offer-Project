import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlaunchComponent } from './onlaunch.component';

describe('OnlaunchComponent', () => {
  let component: OnlaunchComponent;
  let fixture: ComponentFixture<OnlaunchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OnlaunchComponent]
    });
    fixture = TestBed.createComponent(OnlaunchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
