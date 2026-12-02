import mongoose from "mongoose"; 

const questionSchema = new mongoose.Schema({
  _id: String, 
  type: {
    type: String, 
    enum: ["MC", "TF", "FIB"], 
  },
  title: String, 
  points: Number, 
  question: String, 
  choices: [{
    _id: String, 
    text: String, 
    correct: Boolean,
  }], 
  answer: Boolean, 
  answers: [String], 
}); 

const quizSchema = new mongoose.Schema({
  _id: String, 
  title: String, 
  course: String, 
  points: Number, 
  numQuestions: Number, 
  available: String, 
  due: String, 
  until: String, 
  published: {type: Boolean, default: false}, 
  description: String, 
  quizType: {type: String, default: "Graded Quiz"}, 
  assignmentGroup: {type: String, default: "Quizzes"}, 
  shuffleAnswers: {type: Boolean, default: true}, 
  timeLimit: {type: Number, default: 20}, 
  multipleAttempts: {type: Boolean, default: false},
  howManyAttempts: {type: Number, default: 1},
  showCorrectAnswers: String,
  accessCode: String,
  oneQuestionAtATime: {type: Boolean, default: true},
  webcamRequired: {type: Boolean, default: false},
  lockQuestionsAfterAnswering: {type: Boolean, default: false},
  questions: [questionSchema],
}, { collection: "quizzes" });

export default quizSchema;