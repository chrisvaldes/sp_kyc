import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastsNombreMaxTransactionComponent } from './toasts-nombre-max-transaction.component';

describe('ToastsNombreMaxTransactionComponent', () => {
  let component: ToastsNombreMaxTransactionComponent;
  let fixture: ComponentFixture<ToastsNombreMaxTransactionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastsNombreMaxTransactionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastsNombreMaxTransactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
