import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandomDrawComponent } from './random-draw.component';

describe('RandomDrawComponent', () => {
  let component: RandomDrawComponent;
  let fixture: ComponentFixture<RandomDrawComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RandomDrawComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RandomDrawComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
