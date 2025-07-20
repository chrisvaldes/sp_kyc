import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvelleApplicationComponent } from './nouvelle-application.component';

describe('NouvelleApplicationComponent', () => {
  let component: NouvelleApplicationComponent;
  let fixture: ComponentFixture<NouvelleApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouvelleApplicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouvelleApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
