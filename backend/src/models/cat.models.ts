import mongoose from "mongoose";

let catSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true
  },
  breed:{
    type: String,
    required: true
  },
  description:{
    type: String,
    required: true
  },
  kiddFrendly:{
    type: Boolean,
    required: true
  },
  apparmentFrendly:{
    type: Boolean,
    required: true
  },
  image:{
    type: String,
    required: true
  },
  lifeSpan:{
    type: Number,
    default: 1,
  },
  energyLevel:{
    type: Number,
    required: true
  },
  color:{
    type: String,
    required: true
  }
},{
  timestamps: true
});

export const CatModel = mongoose.model("Cat", catSchema);
export default CatModel;