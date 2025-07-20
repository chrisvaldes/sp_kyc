import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevenirClientParticulierComponent } from './devenir-client-particulier.component';

describe('DevenirClientParticulierComponent', () => {
  let component: DevenirClientParticulierComponent;
  let fixture: ComponentFixture<DevenirClientParticulierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevenirClientParticulierComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevenirClientParticulierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
