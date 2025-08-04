import { Component, input, output } from '@angular/core';
import { IParticipants } from '../../../../shared/interfaces/IParticipants';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-card-participants',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './card-participants.component.html',
  styleUrl: './card-participants.component.scss'
})
export class CardParticipantsComponent {

  protected select = output<IParticipants>();
  public participantDelete = output<IParticipants>();

  public participantActive = input.required<boolean>();
  public participant = input.required<IParticipants>();

  protected form = new FormGroup({
  })

  public SelectParticipant(participant: IParticipants) {
    this.select.emit(participant);
  }

  public DeleteParticipant() {
    this.participantDelete.emit(this.participant());
  }
}
