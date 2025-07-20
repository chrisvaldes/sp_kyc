import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastsFailedUpdateComponent } from './toasts-failed-update.component';

describe('ToastsFailedUpdateComponent', () => {
  let component: ToastsFailedUpdateComponent;
  let fixture: ComponentFixture<ToastsFailedUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastsFailedUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastsFailedUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
