import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DebloquerClientComponent } from './debloquer-client.component';

describe('DebloquerClientComponent', () => {
  let component: DebloquerClientComponent;
  let fixture: ComponentFixture<DebloquerClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DebloquerClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DebloquerClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
