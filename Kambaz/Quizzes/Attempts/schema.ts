import mongoose from "mongoose";
const schema = new mongoose.Schema({
  _id: String, 
  quizId: String, 
  studentId: String, 
  answers: mongoose.Schema.Types.Mixed, 
  score: Number, 
  submitTime: String,
},
{ collection: "attempts" }); 
export default schema; 