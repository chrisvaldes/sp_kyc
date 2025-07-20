import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoixDevenirClientComponent } from './choix-devenir-client.component';

describe('ChoixDevenirClientComponent', () => {
  let component: ChoixDevenirClientComponent;
  let fixture: ComponentFixture<ChoixDevenirClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoixDevenirClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChoixDevenirClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
