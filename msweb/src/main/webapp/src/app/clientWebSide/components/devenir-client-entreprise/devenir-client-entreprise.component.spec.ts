import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevenirClientEntrepriseComponent } from './devenir-client-entreprise.component';

describe('DevenirClientEntrepriseComponent', () => {
  let component: DevenirClientEntrepriseComponent;
  let fixture: ComponentFixture<DevenirClientEntrepriseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevenirClientEntrepriseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevenirClientEntrepriseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
