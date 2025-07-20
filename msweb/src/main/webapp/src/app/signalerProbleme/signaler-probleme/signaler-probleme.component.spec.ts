import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalerProblemeComponent } from './signaler-probleme.component';

describe('SignalerProblemeComponent', () => {
  let component: SignalerProblemeComponent;
  let fixture: ComponentFixture<SignalerProblemeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalerProblemeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalerProblemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
