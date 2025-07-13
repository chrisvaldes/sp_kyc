import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastSupprimerComponent } from './toast-supprimer.component';

describe('ToastSupprimerComponent', () => {
  let component: ToastSupprimerComponent;
  let fixture: ComponentFixture<ToastSupprimerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastSupprimerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastSupprimerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
