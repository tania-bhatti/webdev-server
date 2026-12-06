// find all, find completed, create, find by id, delete 

import model from "./model"; 
import { v4 as uuidv4 } from "uuid";
export default function TodoDao() {
  const findAllTodos = () => model.find(); 
  const findTodosById = (todoId) => model.findById(todoId);
  const findCompletedTodos = (completed) => model.find({ completed }); 
  const createTodo = (todo) => {
    const newTodo = {...todo, _id: uuidv4()}; 
    return model.create(newTodo); 
  }; 
  const deleteTodo = (todoId) => {
    return model.findByIdAndDelete(todoId); 
  };
  const updateTodo = (todoId, todo) => {
    return model.updateOne({_id: todoId}, {$set: todo});
  }
  return { findAllTodos, findTodosById, findCompletedTodos, createTodo, deleteTodo, updateTodo };
}