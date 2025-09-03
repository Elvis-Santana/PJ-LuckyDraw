import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardExampleFunctionComponent, ICard_example_function } from './card-example-function.component';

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

    const card_example_function:ICard_example_function = {
      icon: 'home',
      title: 'Card Title',
      text: 'This is a card example function component.',
      img: 'https://example.com/image.jpg'
    }

    fixture.componentRef.setInput('card',card_example_function)
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it("should have input card",()=>{
    
  })
});
