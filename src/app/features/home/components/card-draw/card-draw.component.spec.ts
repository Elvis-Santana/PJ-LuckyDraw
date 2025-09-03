import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardDrawComponent } from './card-draw.component';
import { MatIconModule } from '@angular/material/icon';
import { RouterTestingModule } from '@angular/router/testing';
import { IDb } from '@/shered/interfaces/IDb';
import { TypeLuckyDraw } from '@/shered/enums/Type-lucky-draw';
import { v4 as uuid } from 'uuid';
import { By } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { fireEvent } from '@testing-library/dom';

describe('CardDrawComponent', () => {
  let component: CardDrawComponent;
  let fixture: ComponentFixture<CardDrawComponent>;
  const db: IDb = {
    id: uuid(),
    name: 'Test Draw',
    typeLuckyDraw: TypeLuckyDraw.RifaNumerica,
    quantity: 10,
    valorUnidade: 5,
    total: 0
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardDrawComponent, RouterTestingModule, MatIconModule]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CardDrawComponent);
    component = fixture.componentInstance;


    fixture.componentRef.setInput("draw", db);
    fixture.detectChanges();
  });

  it('should create', () => {

    expect(component).toBeTruthy();
  });

  it('should contei elementos do componente', () => {

    const nameDebug = fixture.debugElement.query(By.css('[data-testid="name"]')).nativeElement;
    const typeDebug = fixture.debugElement.query(By.css('[data-testid="type"]')).nativeElement;


    expect(nameDebug.textContent).toEqual(db.name);
    expect(typeDebug.textContent).toEqual("rifa de números");
  })

  it('should emit delete event', () => {

    @Component({
      selector: 'app-host-component',
      imports: [CardDrawComponent],
      template: `<app-card-draw [draw]="draw" (deleteSorteio)="onDelete($event)"></app-card-draw>`


    }) class TestHostComponent {
      draw = db;

      public onDelete(event: IDb) {
      }
    }
    const testHost = TestBed.createComponent(TestHostComponent);
    const deleteSpy = jest.spyOn(testHost.componentInstance, 'onDelete');

    testHost.detectChanges();
    const deleteBtnDeug = testHost.debugElement.query(By.css('[data-testid="delete"]'));

    expect(deleteBtnDeug.nativeElement).toBeTruthy();


    fireEvent.click(deleteBtnDeug.nativeElement);
    testHost.detectChanges();

    expect(deleteSpy).toHaveBeenCalledWith(db);


  })
});
