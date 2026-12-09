import mongoose, { Schema, Model, Types } from "mongoose";

export interface IOpportunity {
  _id: Types.ObjectId;
  number: string;
  icon: string;
  title: string;
  description: string;
}

const OpportunitySchema = new Schema<IOpportunity>(
  {
    _id: {
      type: Schema.Types.ObjectId,
      auto: true,
    },
    number: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const Opportunity: Model<IOpportunity> =
  mongoose.models.Opportunity ||
  mongoose.model<IOpportunity>("Opportunity", OpportunitySchema);

export default Opportunity;
