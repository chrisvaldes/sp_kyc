import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastsMontantSupSeuilComponent } from './toasts-montant-sup-seuil.component';

describe('ToastsMontantSupSeuilComponent', () => {
  let component: ToastsMontantSupSeuilComponent;
  let fixture: ComponentFixture<ToastsMontantSupSeuilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastsMontantSupSeuilComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastsMontantSupSeuilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
