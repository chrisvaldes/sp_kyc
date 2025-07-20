import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilConformiteComponent } from './profil-conformite.component';

describe('ProfilConformiteComponent', () => {
  let component: ProfilConformiteComponent;
  let fixture: ComponentFixture<ProfilConformiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfilConformiteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfilConformiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
