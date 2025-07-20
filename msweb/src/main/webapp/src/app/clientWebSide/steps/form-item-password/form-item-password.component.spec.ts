import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormItemPasswordComponent } from './form-item-password.component';

describe('FormItemPasswordComponent', () => {
  let component: FormItemPasswordComponent;
  let fixture: ComponentFixture<FormItemPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormItemPasswordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormItemPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
