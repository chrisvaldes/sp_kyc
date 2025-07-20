import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormItemBasicComponent } from './form-item-basic.component';

describe('FormItemBasicComponent', () => {
  let component: FormItemBasicComponent;
  let fixture: ComponentFixture<FormItemBasicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormItemBasicComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormItemBasicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
