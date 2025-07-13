import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailInterfaceClientComponent } from './email-interface-client.component';

describe('EmailInterfaceClientComponent', () => {
  let component: EmailInterfaceClientComponent;
  let fixture: ComponentFixture<EmailInterfaceClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailInterfaceClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailInterfaceClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
