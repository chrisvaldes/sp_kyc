import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauPaysComponent } from './nouveau-pays.component';

describe('NouveauPaysComponent', () => {
  let component: NouveauPaysComponent;
  let fixture: ComponentFixture<NouveauPaysComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouveauPaysComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouveauPaysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
