import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauGroupeComponent } from './nouveau-groupe.component';

describe('NouveauGroupeComponent', () => {
  let component: NouveauGroupeComponent;
  let fixture: ComponentFixture<NouveauGroupeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouveauGroupeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouveauGroupeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
