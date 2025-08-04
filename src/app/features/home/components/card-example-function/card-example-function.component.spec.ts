import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardExampleFunctionComponent } from './card-example-function.component';

describe('CardExampleFunctionComponent', () => {
  let component: CardExampleFunctionComponent;
  let fixture: ComponentFixture<CardExampleFunctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardExampleFunctionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardExampleFunctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
