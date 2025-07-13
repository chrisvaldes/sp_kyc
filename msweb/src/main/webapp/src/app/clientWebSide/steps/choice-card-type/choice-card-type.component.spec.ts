import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoiceCardTypeComponent } from './choice-card-type.component';

describe('ChoiceCardTypeComponent', () => {
  let component: ChoiceCardTypeComponent;
  let fixture: ComponentFixture<ChoiceCardTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoiceCardTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChoiceCardTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
