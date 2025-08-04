import { ISelectNumber } from "./IParticipants";


export default interface ILuckyDraw extends ISelectNumber{
  click: boolean;
  idParticipant?: string;

}
