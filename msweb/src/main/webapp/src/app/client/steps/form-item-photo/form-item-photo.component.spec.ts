import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormItemContactComponent } from './form-item-photo.component';

describe('FormItemContactComponent', () => {
  let component: FormItemContactComponent;
  let fixture: ComponentFixture<FormItemContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormItemContactComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormItemContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
