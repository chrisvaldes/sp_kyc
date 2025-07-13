import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlacklistInterneComponent } from './blacklist-interne.component';

describe('BlacklistInterneComponent', () => {
  let component: BlacklistInterneComponent;
  let fixture: ComponentFixture<BlacklistInterneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlacklistInterneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlacklistInterneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
