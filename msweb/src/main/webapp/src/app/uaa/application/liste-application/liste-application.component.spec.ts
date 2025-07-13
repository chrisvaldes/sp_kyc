import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeApplicationComponent } from './liste-application.component';

describe('ListeApplicationComponent', () => {
  let component: ListeApplicationComponent;
  let fixture: ComponentFixture<ListeApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeApplicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
