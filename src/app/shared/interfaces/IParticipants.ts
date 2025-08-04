export interface ISelectNumber {
  idNumberSelect: string;
  numberSelect: number;
}
export interface IParticipants {
  id: string;
  name: string;
  numbers: ISelectNumber[];
}
