import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BloquerClientComponent } from './bloquer-client.component';

describe('BloquerClientComponent', () => {
  let component: BloquerClientComponent;
  let fixture: ComponentFixture<BloquerClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BloquerClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BloquerClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
