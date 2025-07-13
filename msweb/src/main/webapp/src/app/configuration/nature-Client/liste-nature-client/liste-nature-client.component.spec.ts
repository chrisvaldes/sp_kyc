import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeNatureClientComponent } from './liste-nature-client.component';

describe('ListeNatureClientComponent', () => {
  let component: ListeNatureClientComponent;
  let fixture: ComponentFixture<ListeNatureClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeNatureClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeNatureClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
