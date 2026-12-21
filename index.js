import express from "express";
import "dotenv/config";
const app = express();
let todos = [
  { id: 1, task: "Buy groceries", completed: false },
  { id: 2, task: "Finish project report", completed: true },
  { id: 3, task: "Call the bank", completed: false }
];
app.use(express.json);
app.get("/api/todos",(req,res)=>{
  if(todos.length === 0){
    res.json({message: "No todos to show"})
  }
  res.status(200).json(todos)
})

app.post("/api/todos",(req,res)=>{
  const body = req.body
  if(!body){
    res.json({message: "Add todo"})
  }
  const todoObj = {
    id: todos.length + 1,
    task: body.task,
    completed: false
  }
  todos.push(todoObj)
  res.status(201).json({message: `Added the task "${todoObj.task}"`, data:todoObj})
})

app.put("/api/todos/:id",(req,res)=>{

  if(todos.length === 0){
    res.json({message: "No items in the todo list"})
  }
  const id= parseInt(req.params.id)
  if(!id){
    res.json({message: "Invalid ID"})
  }
  const body = req.body
  const obj = todos.find((todo)=>{todo.id === id})
  if(!obj){
    res.json({message: "No todo of that id"})
  }
  todos = todos.map((todo,index)=>{
    id === index ? {...todo,task: body.task, completed:body.completed} : todo
  })

  res.status(200).json({message: `Updated tasks at index ${id}`})
})

app.delete("/api/todos/:id",(req,res)=>{
  const id = parseInt(req.params.id)
   if(todos.length === 0){
    res.json({message: "No todos to delete from"})
  }
  const delTodo = todos.slice(id,1);
  res.status(200).json({message: `Deleted the task "${delTodo.task}"`})
})

const PORT = process.env.PORT;
app.listen(PORT,"0.0.0.0",()=>{
  console.log(`Server is running on Port ${PORT}`)
})