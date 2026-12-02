import QuizDao from "./dao";

export default function QuizRoutes(app) {
  const dao = QuizDao(); 

  const findAllQuizzes = async (req, res) => {
    const { quizId } = req.params; 
    if (quizId) {
      const quizzes = await dao.findQuizById(quizId);
      res.json(quizzes); 
      return;
    }
    const quizzes = await dao.findAllQuizzes(); 
    res.json(quizzes); 
  }; 
  app.get("/api/quizzes", findAllQuizzes); 
  app.get("/api/quizzes/:quizId", findAllQuizzes); 

  const createQuiz = async (req, res) => {
    const quiz = await dao.createQuiz(req.body); 
    res.json(quiz); 
  }; 
  app.post("/api/quizzes", createQuiz); 

  const deleteQuiz = async (req, res) => {
    const { quizId } = req.params; 
    const status = await dao.deleteQuiz(quizId); 
    res.send(status); 
  }; 
  app.delete("/api/quizzes/:quizId", deleteQuiz);

  const updateQuiz = async (req, res) => {
    const { quizId } = req.params; 
    const quizUpdates = req.body; 
    const status = await dao.updateQuiz(quizId, quizUpdates); 
    res.send(status);
  };
  app.put("/api/quizzes/:quizId", updateQuiz);
}