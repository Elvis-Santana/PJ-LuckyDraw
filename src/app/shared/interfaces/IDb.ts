import { TypeLuckyDraw } from "../enums/Type-lucky-draw";
import ILuckyDraw from "./ILucky-draw";
import { IParticipants } from "./IParticipants";

export interface Draw {

}
export interface IDb {
  id: string;
  name: string;
  typeLuckyDraw: TypeLuckyDraw
  quantity?: number;
  participants?: Array<IParticipants>;
  luckyDraws?: Array<ILuckyDraw>
}
