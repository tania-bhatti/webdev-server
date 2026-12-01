import model from "./model"; 
import { v4 as uuidv4 } from "uuid"; 

export default function TodosDao() {
  const findAll = () => model.find(); 
  const findCompleted = (completed) => model.find({ completed: true }); 
  const createTodo = (todo) => {
    const newTodo = {...todo, _id: uuidv4()}; 
    return model.create(newTodo);
  }
  return { findAll, findCompleted, createTodo };
}