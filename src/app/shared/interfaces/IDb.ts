import { TypeLuckyDraw } from "../enums/Type-lucky-draw";
import ILuckyDraw from "./ILucky-draw";
import { IParticipants, ParticipantBase } from "./IParticipants";

export interface Name {
  idNameSelect: string;
  name: string;
  idParticipant?: string;
}
export interface IDb {
  id: string;
  name: string;
  typeLuckyDraw: TypeLuckyDraw;
  quantity?: number;
  // names?:Array<Name>;
  participants?: Array<ParticipantBase>;
  luckyDraws?: Array<ILuckyDraw>;
  valorUnidade: number;
  total:number;
}
