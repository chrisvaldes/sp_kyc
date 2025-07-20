import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauTypeOperationComponent } from './nouveau-type-operation.component';

describe('NouveauTypeOperationComponent', () => {
  let component: NouveauTypeOperationComponent;
  let fixture: ComponentFixture<NouveauTypeOperationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouveauTypeOperationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouveauTypeOperationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
