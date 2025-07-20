import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreationTransactionComponent } from './creation-transaction.component';

describe('CreationTransactionComponent', () => {
  let component: CreationTransactionComponent;
  let fixture: ComponentFixture<CreationTransactionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreationTransactionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreationTransactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
