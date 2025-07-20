import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvelleNatureClientComponent } from './nouvelle-nature-client.component';

describe('NouvelleNatureClientComponent', () => {
  let component: NouvelleNatureClientComponent;
  let fixture: ComponentFixture<NouvelleNatureClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouvelleNatureClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouvelleNatureClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
