import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeProblemeSignalerComponent } from './liste-probleme-signaler.component';

describe('ListeProblemeSignalerComponent', () => {
  let component: ListeProblemeSignalerComponent;
  let fixture: ComponentFixture<ListeProblemeSignalerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeProblemeSignalerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeProblemeSignalerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
