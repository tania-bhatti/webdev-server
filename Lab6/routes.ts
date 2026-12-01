import TodosDao from "./dao";

export default function TodosRoutes(app) {
  const dao = TodosDao(); 

  const findTodos = async (req, res) => {
    const { completed } = req.query; 
    if (completed === "true") {
      const todos = await dao.findCompleted(true); 
      res.json(todos); 
      return; 
    }
    const todos = await dao.findAll(); 
    res.json(todos); 
  };
  app.get("/lab/todos", findTodos); 

  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body); 
    res.json(todo); 
  };
  app.post("/lab/todos", createTodo);
}