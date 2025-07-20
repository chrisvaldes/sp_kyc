import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastsNouveauChampsComponent } from './toasts-nouveau-champs.component';

describe('ToastsNouveauChampsComponent', () => {
  let component: ToastsNouveauChampsComponent;
  let fixture: ComponentFixture<ToastsNouveauChampsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastsNouveauChampsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastsNouveauChampsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
