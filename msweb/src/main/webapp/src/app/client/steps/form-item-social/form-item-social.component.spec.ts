import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormItemSocialComponent } from './form-item-social.component';

describe('FormItemSocialComponent', () => {
  let component: FormItemSocialComponent;
  let fixture: ComponentFixture<FormItemSocialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormItemSocialComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormItemSocialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
