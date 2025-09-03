import { ComponentFixture, TestBed } from '@angular/core/testing';
import { v4 as uuid } from 'uuid';
import { ButtonLuckyDrawComponent } from './button-lucky-draw.component';
import ILuckyDraw from '../../interfaces/ILucky-draw';
import { By } from '@angular/platform-browser';
import { fireEvent } from '@testing-library/dom';
import { IParticipants } from '../../interfaces/IParticipants';
import { Component } from '@angular/core';

describe('ButtonLuckyDrawComponent', () => {
  let component: ButtonLuckyDrawComponent;
  let fixture: ComponentFixture<ButtonLuckyDrawComponent>;

  const participants: IParticipants = {
    id: uuid(),
    name: "name",
    gasto: 0,
    numbers: [

    ]
  }

  const luckyDraw: ILuckyDraw = {
    click: false,
    idNumberSelect: uuid(),
    numberSelect: 1,
    idParticipant: undefined,

  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonLuckyDrawComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ButtonLuckyDrawComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('buttonLuckyDraw', luckyDraw);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it("shoud Renderizar button com o numero esperado ", () => {

    //arrage
    const expectedNumber = luckyDraw.numberSelect;
    const buttonDebug = fixture.debugElement.query(By.css('[data-testid="button-test-mark-number"]'));

    //act
    const result: number = Number(buttonDebug.nativeElement.textContent);

    //assert
    expect(result).toBe(expectedNumber);

  })

  it("shoud  verificar evento do button quando clicado", () => {
    @Component({
      imports: [ButtonLuckyDrawComponent],
      template: `
        <app-button-lucky-draw [buttonLuckyDraw]="item" (mark)="onMarkCard($event)" />
      `

    }) class TestComponent {


      item: ILuckyDraw = luckyDraw;

      onMarkCard(luckyDraw: ILuckyDraw) {
         luckyDraw.click = true;
         luckyDraw.idParticipant = participants.id;
      }
    }


    //arrage
    const testFixture = TestBed.createComponent(TestComponent);
    const testCompoment = testFixture.componentInstance
    fixture.detectChanges();

    const buttonDebug = testFixture.debugElement.query(By.css('[data-testid="button-test-mark-number"]'));

    const spy = jest.spyOn(testCompoment, 'onMarkCard');
    testFixture.detectChanges();


    //act

    fireEvent.click(buttonDebug.nativeElement);

    testFixture.detectChanges();

    //assert

    expect(buttonDebug).toBeTruthy();
    expect(spy).toHaveBeenCalledWith(luckyDraw);
    expect(buttonDebug.classes['clicked']).toBeTruthy();

  })

});
