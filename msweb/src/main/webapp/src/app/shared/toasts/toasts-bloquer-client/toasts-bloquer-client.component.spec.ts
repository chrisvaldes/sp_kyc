import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastsBloquerClientComponent } from './toasts-bloquer-client.component';

describe('ToastsBloquerClientComponent', () => {
  let component: ToastsBloquerClientComponent;
  let fixture: ComponentFixture<ToastsBloquerClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastsBloquerClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastsBloquerClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
