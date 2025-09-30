import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigLuckyDrawComponent } from './config-lucky-draw.component';

describe('ConfigLuckyDrawComponent', () => {
  let component: ConfigLuckyDrawComponent;
  let fixture: ComponentFixture<ConfigLuckyDrawComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigLuckyDrawComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigLuckyDrawComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
