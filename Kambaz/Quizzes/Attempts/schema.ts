import mongoose from "mongoose";
const schema = new mongoose.Schema({
  _id: String, 
  quiz: String, 
  student: String, 
  answers: {type: mongoose.Schema.Types.Mixed, default: {}}, 
  score: Number, 
  submitted: Boolean,
  submittedAt: String,
},
{ collection: "attempts" }); 
export default schema; 