import model from "./model"; 
import { v4 as uuidv4 } from "uuid";

export default function AttemptsDao() {
  const findAllAttempts = () => model.find(); 
  const findAttemptById = (attemptId) => model.findById(attemptId);
  const findAttemptsByQuizId = (quizId) => model.find({quiz: quizId}); 
  const findAttemptsByStudentId = (studentId) => model.find({student: studentId}); 
  const createAttempt = (attempt) => {
    const newAttempt = {...attempt, _id: uuidv4()}; 
    return model.create(newAttempt); 
  }
  const updateAttempt = (attemptId, attempt) => {
    return model.updateOne({_id: attemptId}, {$set: attempt}); 
  };
  return { findAllAttempts, findAttemptById, findAttemptsByStudentId, findAttemptsByQuizId, createAttempt, updateAttempt };
}