import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientsSuspectComponent } from './clients-suspect.component';

describe('ClientsSuspectComponent', () => {
  let component: ClientsSuspectComponent;
  let fixture: ComponentFixture<ClientsSuspectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientsSuspectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientsSuspectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
