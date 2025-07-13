import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalBlacklisterComponent } from './modal-blacklister.component';

describe('ModalBlacklisterComponent', () => {
  let component: ModalBlacklisterComponent;
  let fixture: ComponentFixture<ModalBlacklisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalBlacklisterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalBlacklisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
