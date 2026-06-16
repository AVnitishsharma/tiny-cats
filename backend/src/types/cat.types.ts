import type { Document } from "mongoose";

export interface ICat extends Document {
  name: string;
  breed: string;
  description: string;
  kiddFrendly: boolean;
  apparmentFrendly: boolean;
  image: string;
  lifeSpan: number;
  energyLevel: number;
  color:string;
}