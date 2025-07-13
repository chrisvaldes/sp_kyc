import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigurerProfilConformiteComponent } from './configurer-profil-conformite.component';

describe('ConfigurerProfilConformiteComponent', () => {
  let component: ConfigurerProfilConformiteComponent;
  let fixture: ComponentFixture<ConfigurerProfilConformiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurerProfilConformiteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigurerProfilConformiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
