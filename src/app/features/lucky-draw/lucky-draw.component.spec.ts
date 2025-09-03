import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuckyDrawComponent } from './lucky-draw.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('LuckyDrawComponent', () => {
  let component: LuckyDrawComponent;
  let fixture: ComponentFixture<LuckyDrawComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuckyDrawComponent,RouterTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LuckyDrawComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
