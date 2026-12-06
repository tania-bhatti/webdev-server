import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function AssignmentsDao() {
  const findAssignmentsForCourse = (courseId) => model.find({course: courseId}); 
  const createAssignment = (assignment) => {
    const newAssignment = {...assignment, _id: uuidv4()}; 
    return model.create(newAssignment); 
  };
  const updateAssignment = (assignmentId, assignment) => {
    return model.updateOne({_id: assignmentId}, {$set: assignment});
  };
  const deleteAssignment = (assignmentId) => {
    return model.deleteOne({_id: assignmentId});
  };
  return {
    findAssignmentsForCourse,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}