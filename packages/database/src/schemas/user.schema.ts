import { Schema } from 'mongoose';

const userSchema = new Schema({
  email: { type: String, required: true, unique: true },
  name: String,
  image: String,
  role: { type: String, default: 'viewer', enum: ['admin', 'viewer'] },
}, { timestamps: true });

export const UserSchema = userSchema;
