import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeTypeOperationComponent } from './liste-type-operation.component';

describe('ListeTypeOperationComponent', () => {
  let component: ListeTypeOperationComponent;
  let fixture: ComponentFixture<ListeTypeOperationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeTypeOperationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeTypeOperationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
