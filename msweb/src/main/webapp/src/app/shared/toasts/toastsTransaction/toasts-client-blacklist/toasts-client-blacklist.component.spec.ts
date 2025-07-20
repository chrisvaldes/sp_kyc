import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastsClientBlacklistComponent } from './toasts-client-blacklist.component';

describe('ToastsClientBlacklistComponent', () => {
  let component: ToastsClientBlacklistComponent;
  let fixture: ComponentFixture<ToastsClientBlacklistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastsClientBlacklistComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastsClientBlacklistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
