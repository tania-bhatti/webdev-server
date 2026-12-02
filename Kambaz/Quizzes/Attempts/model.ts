import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("AttemptsModel", schema);
export default model;