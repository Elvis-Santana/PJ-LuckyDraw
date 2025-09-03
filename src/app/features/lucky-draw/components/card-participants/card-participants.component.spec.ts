import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardParticipantsComponent } from './card-participants.component';
import { NgClass } from '@angular/common';
import { ParticipantBase, participantNumber } from '@/shered/interfaces/IParticipants';
import { v4 as uuid } from 'uuid';
import ILuckyDraw from '@/shered/interfaces/ILucky-draw';
import { AfterViewChecked, AfterViewInit, Component, contentChild, ContentChild, QueryList, ViewChild, viewChild, ViewChildren, viewChildren } from '@angular/core';
import { By } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { CardLayoutComponent, CardHenderComponent, CardBadyComponent } from '@/shered/card-layout/card-layout.component';
import { ButtonLuckyDrawComponent } from '@/shered/components/button-lucky-draw/button-lucky-draw.component';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { fireEvent } from '@testing-library/dom';

describe('CardParticipantsComponent', () => {
  let component: CardParticipantsComponent;
  let fixture: ComponentFixture<CardParticipantsComponent>;

  const participant: ParticipantBase = new participantNumber("123", "Elvis", [
    { idNumberSelect: uuid(), numberSelect: 1 },
    { idNumberSelect: uuid(), numberSelect: 2 },
    { idNumberSelect: uuid(), numberSelect: 3 },
  ], 10);

  const max = 10;
  const card: ILuckyDraw[] = [
    { idParticipant: '', click: false, idNumberSelect: uuid(), numberSelect: 1 },
  ];

  const participantActive = false;

  @Component({
    standalone: true,
    selector: 'app-host-component',
    imports: [ReactiveFormsModule, MatIconModule, ButtonLuckyDrawComponent, CardParticipantsComponent, CardLayoutComponent, CardHenderComponent, CardBadyComponent],
    template: `<app-card-participants
        [participant]="participant"
        [card]="card"
        [max]="max"
        [participantActive]="participantActive"
        (select)="onSelectParticipant($event)"
        (participantDelete)="onDeleteParticipant($event)"
        (mark)="onMarkCardParticipant($event.participants, $event.luckyDraw)"
        ></app-card-participants>`,
  }) class HostComponent implements AfterViewInit {

    @ViewChild(CardParticipantsComponent) cardParticipants!: CardParticipantsComponent;
    ngAfterViewInit(): void {
    }


    participant: ParticipantBase = participant;
    card: ILuckyDraw[] = card;
    max: number = max;
    participantActive: boolean = participantActive;

    onSelectParticipant(participant: ParticipantBase) {
    }

    onDeleteParticipant(participant: ParticipantBase) {
    }

    onMarkCardParticipant(participant: ParticipantBase, card: ILuckyDraw) {
    }
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardParticipantsComponent, NgClass]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CardParticipantsComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('participant', participant);
    fixture.componentRef.setInput('card', card);
    fixture.componentRef.setInput('max', max);
    fixture.componentRef.setInput('participantActive', participantActive);


    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should  textContent card participants ', () => {

    const participantNameDebug = fixture.debugElement.query(By.css('[data-testid="participant-name"]'));
    const numberSelectDebug = fixture.debugElement.queryAll(By.css('[data-testid="number-select"]'));

    fixture.detectChanges();

    expect(participantNameDebug.nativeElement.textContent).toBe(participant.name);

    numberSelectDebug.forEach((a, index) =>
      expect(participant.numbers[index].numberSelect).toBe(Number(a.nativeElement.textContent))
    )

  })

  it('should select participant', () => {


    const hostFixture = TestBed.createComponent(HostComponent);
    hostFixture.detectChanges();

    const btnDebug = hostFixture.debugElement.query(By.css('[data-testid="select-participant"]'));
    const spy = jest.spyOn(hostFixture.componentInstance, 'onSelectParticipant');

    expect(btnDebug).toBeTruthy();

    fireEvent.click(btnDebug.nativeElement);
    hostFixture.detectChanges();

    expect(spy).toHaveBeenCalledWith(participant);



  })

  it('should  delete', () => {

    const hostFixture = TestBed.createComponent(HostComponent);
    hostFixture.detectChanges();

    const btnDebug = hostFixture.debugElement.query(By.css('[data-testid="delete-participant"]'));
    const spy = jest.spyOn(hostFixture.componentInstance, 'onDeleteParticipant');
    expect(btnDebug).toBeTruthy();
    fireEvent.click(btnDebug.nativeElement);
    hostFixture.detectChanges();
    expect(spy).toHaveBeenCalledWith(participant)
  })

  it("should add number", () => {

    const hostFixture = TestBed.createComponent(HostComponent)

    const syp = jest.spyOn(hostFixture.componentInstance, 'onMarkCardParticipant');
    hostFixture.detectChanges();

    const addNumberDebug = hostFixture.debugElement.query(By.css('[data-testid="add-number"]'));
    expect(addNumberDebug).toBeTruthy();

    const selectDebug = hostFixture.debugElement.query(By.css('[data-testid="select-number"]'));
    expect(selectDebug).toBeTruthy();

    hostFixture.componentInstance.cardParticipants.form = new FormGroup({
      luckyDraw: new FormControl<ILuckyDraw | null>(card[0])
    });

    hostFixture.detectChanges();

    expect(hostFixture.componentInstance.cardParticipants.form.get('luckyDraw')?.value).toEqual(card[0]);
    hostFixture.detectChanges();

    fireEvent.click(addNumberDebug.nativeElement);
    hostFixture.detectChanges();

    expect(syp).toHaveBeenCalledWith(participant, card[0]);

  })

});
