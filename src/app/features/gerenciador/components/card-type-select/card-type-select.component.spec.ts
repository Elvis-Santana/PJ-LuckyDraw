import { ComponentFixture, TestBed } from '@angular/core/testing';
import { screen, fireEvent } from '@testing-library/dom';

import { CardTypeSelectComponent } from './card-type-select.component';
import ICardTypeSelect from '../../interfaces/ICard-Type-Select';
import { TypeLuckyDraw } from '../../../../shared/enums/Type-lucky-draw';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';




describe('CardTypeSelectComponent', () => {
  let component: CardTypeSelectComponent;
  let fixture: ComponentFixture<CardTypeSelectComponent>;
  const objectExpect: ICardTypeSelect = {
    Type: TypeLuckyDraw.RifaNumerica,
    Description: "lorem ipsum dolor sit amet consectetur adipisicing elit. ",
    Title: "title"
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardTypeSelectComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CardTypeSelectComponent);
    component = fixture.componentInstance;


    fixture.componentRef.setInput("cardType", objectExpect);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it("should event", () => {
    @Component({
      standalone: true,

      selector: 'app-test-card-type-select',
      imports: [CardTypeSelectComponent],
      template: `

       <app-card-type-select [cardType]="data"  (selectType)="onEventSelectType($event)"></app-card-type-select>
      `,

    }) class TestCompoment {

      data =objectExpect

      onEventSelectType(cardTypeSelect: ICardTypeSelect) { }
    }

    const test_fixture = TestBed.createComponent(TestCompoment);
    const testCompoment = test_fixture.componentInstance;

    const spy = jest.spyOn(testCompoment, 'onEventSelectType');
    test_fixture.detectChanges();


    const button = test_fixture.debugElement.query(By.css('[data-testId="input-test-event-select-type"]'));
    expect(button).toBeTruthy();

    fireEvent.click(button.nativeElement);
    test_fixture.detectChanges();


    expect(spy).toHaveBeenCalledWith(objectExpect);


  });


})

