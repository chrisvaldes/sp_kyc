import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvelleDeviseComponent } from './nouvelle-devise.component';

describe('NouvelleDeviseComponent', () => {
  let component: NouvelleDeviseComponent;
  let fixture: ComponentFixture<NouvelleDeviseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouvelleDeviseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouvelleDeviseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
