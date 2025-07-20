import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValiderDeblocageClientComponent } from './valider-deblocage-client.component';

describe('ValiderDeblocageClientComponent', () => {
  let component: ValiderDeblocageClientComponent;
  let fixture: ComponentFixture<ValiderDeblocageClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValiderDeblocageClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValiderDeblocageClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
