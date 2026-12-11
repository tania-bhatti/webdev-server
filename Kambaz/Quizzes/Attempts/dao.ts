import model from "./model"; 
import { v4 as uuidv4 } from "uuid";

export default function AttemptsDao() {
  const findAttemptById = (attemptId) => model.findById(attemptId);
  const findAttemptsByStudentId = (studentId) => model.find({student: studentId}); 
  const createAttempt = (attempt) => {
    const newAttempt = {...attempt, _id: uuidv4()}; 
    return model.create(newAttempt); 
  }
  const updateAttempt = (attemptId, attempt) => {
    return model.updateOne({_id: attemptId}, {$set: attempt}); 
  };
  return { findAttemptById, findAttemptsByStudentId, createAttempt, updateAttempt };
}