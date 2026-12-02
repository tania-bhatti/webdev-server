import model from "./model"; 
import { v4 as uuidv4 } from "uuid";

export default function QuizDao() {
  const findAllQuizzes = () => model.find(); 
  const findQuizById = (quizId) => model.findById(quizId); 
  const updateQuiz = (quizId, quiz) => {
    return model.updateOne({_id: quizId}, {$set: quiz}); 
  };
  const deleteQuiz = (quizId) => {
    return model.findByIdAndDelete(quizId); 
  };
  const createQuiz = (quiz) => {
    const newQuiz = {...quiz, _id: uuidv4()}; 
    return model.create(newQuiz); 
  }; 
  return { findAllQuizzes, findQuizById, updateQuiz, deleteQuiz, createQuiz }; 
}