// createAttempt, findattempsbyquizid, findattemptsbystudentid, updateattempt
import model from "./model"; 
import { v4 as uuidv4 } from "uuid";

export default function AttemptsDao() {
  const findAllAttempts = () => model.find(); 
  const findAttemptsByQuizId = (quizId) => model.findById(quizId); 
  const findAttemptsByStudentId = (studentId) => model.findById(studentId); 
  const createAttempt = (attempt) => {
    const newAttempt = {...attempt, _id: uuidv4()}; 
    return model.create(newAttempt); 
  }
  const updateAttempt = (attemptId, attempt) => {
    return model.updateOne({_id: attemptId}, {$set: attempt}); 
  };
  return { findAllAttempts, findAttemptsByStudentId, findAttemptsByQuizId, createAttempt, updateAttempt };
}