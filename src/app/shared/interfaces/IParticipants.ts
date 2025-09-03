import { IDb } from "./IDb";

export interface ISelectNumber {
  idNumberSelect: string;
  numberSelect: number;
}
export interface IParticipants {
  id: string;
  name: string;
  numbers: ISelectNumber[];
  gasto: number;
}


export abstract class ParticipantBase implements IParticipants {
  id: string;
  name: string;
  numbers: ISelectNumber[];
  gasto: number;

  constructor(id: string, name: string,numbers: ISelectNumber[], gasto: number) {
    this.id = id;
    this.name = name;
    this.numbers = numbers;
    this.gasto = gasto;
  }

  public updateGasto(db: IDb) {
    db.total += db.valorUnidade;
    this.gasto += db.valorUnidade;
  }



}

export class participantName extends ParticipantBase {


  constructor(id: string, name: string,  numbers: ISelectNumber[],gasto: number) {
    super(id, name,numbers, gasto);
  }



}

export class participantNumber extends ParticipantBase {

  constructor(id: string, name: string,  numbers: ISelectNumber[],gasto: number) {
    super(id, name, numbers,gasto);
  }


}
