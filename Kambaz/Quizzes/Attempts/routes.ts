import AttemptsDao from "./dao";

export default function AttemptsRoutes(app) {
  const dao = AttemptsDao(); 

  const findAllAttempts = async (req, res) => {    
    const attempts = await dao.findAllAttempts(); 
    res.json(attempts); 
  };
  app.get("/api/attempts", findAllAttempts);

  const findAttemptById = async (req, res) => {
    const { attemptId } = req.params; 
    const attempts = await dao.findAttemptById(attemptId); 
    res.json(attempts); 
  }
  app.get("/api/attempts/:attemptId", findAttemptById);

  const findAttemptsByQuizId = async (req, res) => {
    const { quizId } = req.params; 
    const attempts = await dao.findAttemptsByQuizId(quizId); 
    res.json(attempts); 
  };
  app.get("/api/attempts/quiz/:quizId", findAttemptsByQuizId); 

  const findAttemptsByStudentId = async (req, res) => {
    const { studentId } = req.params; 
    const attempts = await dao.findAttemptsByStudentId(studentId); 
    res.json(attempts); 
  };
  app.get("/api/attempts/student/:studentId", findAttemptsByStudentId); 
  
  const createAttempt = async (req, res) => {
    const attempt = await dao.createAttempt(req.body); 
    res.json(attempt);
  }; 
  app.post("/api/attempts", createAttempt); 

  const updateAttempt = async (req, res) => {
    const { attemptId } = req.params; 
    const attemptUpdates = req.body; 
    const status = await dao.updateAttempt(attemptId, attemptUpdates); 
    res.send(status); 
  }; 
  app.put("/api/attempts/:attemptId", updateAttempt);
}