import TodoDao from "./dao"; 

export default function TodoRoutes(app) {
  const dao = TodoDao(); 

  const findAllTodos = async (req, res) => {
    const { completed } = req.query; 
    if (completed !== undefined) {
      const isCompleted = completed === "true"; 
      const todos = await dao.findCompletedTodos(isCompleted); 
      res.json(todos);
      return; 
    }
    const todos = await dao.findAllTodos(); 
    res.json(todos); 
  }; 
  app.get("/lab6/todos", findAllTodos); 

  const findTodosById = async (req, res) => {
    const todo = await dao.findTodosById(req.params.todoId); 
    res.json(todo); 
  };
  app.get("/lab6/todos/:todoId", findTodosById); 

  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body); 
    res.json(todo);
  }
  app.post("/lab6/todos", createTodo); 

  const deleteTodo = async (req, res) => {
    const {todoId} = req.params; 
    const status = await dao.deleteTodo(todoId); 
    res.send(status);
  }
  app.delete("/lab6/todos/:todoId", deleteTodo);

  const updateTodo = async (req, res) => {
    const { todoId } = req.params; 
    const todoUpdates = req.body; 
    const status = await dao.updateTodo(todoId, todoUpdates);
    res.send(status);
  }
  app.put("/lab6/todos/:todoId", updateTodo);
}