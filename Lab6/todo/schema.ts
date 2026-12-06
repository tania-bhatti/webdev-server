import mongoose from "mongoose";
const schema = new mongoose.Schema({
  _id: String,
  title: String,
  completed: Boolean, 
  todos: []
},
{ collection: "todo" });
export default schema;