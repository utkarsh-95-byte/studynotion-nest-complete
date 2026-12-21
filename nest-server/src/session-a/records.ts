import { Types } from 'mongoose';

export interface Account {
  _id: Types.ObjectId;
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  accountType: string;
  active?: boolean;
  approved?: boolean;
  courses?: Types.ObjectId[];
  sessionVersion?: number;
}

export interface Session {
  id: string;
  actor: Types.ObjectId;
  role: string;
  version: number;
  expiresAt: Date;
}

export interface MediaAsset {
  _id: Types.ObjectId;
  course: Types.ObjectId;
  section: Types.ObjectId;
  lesson: Types.ObjectId;
  revision: number;
  file: string;
  state: 'eligible' | 'withdrawn';
  previousDelivery: 'never-public' | 'disabled';
}
