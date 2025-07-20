import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauCompteUtilisateurComponent } from './nouveau-compte-utilisateur.component';

describe('NouveauCompteUtilisateurComponent', () => {
  let component: NouveauCompteUtilisateurComponent;
  let fixture: ComponentFixture<NouveauCompteUtilisateurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouveauCompteUtilisateurComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouveauCompteUtilisateurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
