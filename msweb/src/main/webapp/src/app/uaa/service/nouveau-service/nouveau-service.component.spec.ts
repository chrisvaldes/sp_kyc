import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauServiceComponent } from './nouveau-service.component';

describe('NouveauServiceComponent', () => {
  let component: NouveauServiceComponent;
  let fixture: ComponentFixture<NouveauServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouveauServiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouveauServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
