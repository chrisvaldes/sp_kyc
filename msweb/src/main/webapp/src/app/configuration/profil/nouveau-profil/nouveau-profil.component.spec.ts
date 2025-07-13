import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauProfilComponent } from './nouveau-profil.component';

describe('NouveauProfilComponent', () => {
  let component: NouveauProfilComponent;
  let fixture: ComponentFixture<NouveauProfilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouveauProfilComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouveauProfilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
