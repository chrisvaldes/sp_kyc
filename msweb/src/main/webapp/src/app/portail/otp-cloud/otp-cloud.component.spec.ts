import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtpCloudComponent } from './otp-cloud.component';

describe('OtpCloudComponent', () => {
  let component: OtpCloudComponent;
  let fixture: ComponentFixture<OtpCloudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtpCloudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtpCloudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
