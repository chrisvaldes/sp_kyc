import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoCardIdComponent } from './info-card-id.component';

describe('InfoCardIdComponent', () => {
  let component: InfoCardIdComponent;
  let fixture: ComponentFixture<InfoCardIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoCardIdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoCardIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
