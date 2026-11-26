import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
  function enrollUserInCourse(userId, courseId) {
    const { enrollments } = db; 
    if (!enrollments.some((e) => e.user === userId && e.course === courseId)) {
      enrollments.push({ _id: uuidv4(), user: userId, course: courseId })};
  }; 
  const findEnrollmentsForUser = (userId) =>
    db.enrollments.filter((student) => student.user === userId);
  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter((student) => student.user !== userId || student.course !== courseId);
  };
  return { enrollUserInCourse, findEnrollmentsForUser, unenrollUserFromCourse };
}