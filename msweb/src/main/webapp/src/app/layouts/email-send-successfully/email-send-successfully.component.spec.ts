import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailSendSuccessfullyComponent } from './email-send-successfully.component';

describe('EmailSendSuccessfullyComponent', () => {
  let component: EmailSendSuccessfullyComponent;
  let fixture: ComponentFixture<EmailSendSuccessfullyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailSendSuccessfullyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailSendSuccessfullyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
