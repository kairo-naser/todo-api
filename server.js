import http, { get } from 'http';
import dotenv from 'dotenv';
import { getAlltasks, addNewTask, updateTaskById  , getTaskById,deleteTaskById  } from './controllers/taskController.js';
dotenv.config();
const port = process.env.PORT 

const server = http.createServer(async(req, res)=>{
    // home page route to show all todos
  if(req.method === 'GET' && req.url === '/'){
    getAlltasks(req, res)
   
  }
//   to add new todo
    else if( req.method === 'POST' && req.url === '/todos/'){
addNewTask(req, res)
     
    }
    // to get single todo by id
  else if(req.method=== 'GET' && req.url.startsWith('/todos')){
   getTaskById(req, res)
  }
//   to update todo by id
  else if(req.method === 'PUT' && req.url.startsWith('/updateTodo/')){
    updateTaskById(req, res)
  }
//   to delete todo by id
  else if(req.method === 'DELETE' && req.url.startsWith('/deleteTodo/')){
 deleteTaskById(req, res)
  }
//   handle not found route
  else {
    res.writeHead(404, {'Content-Type': 'application/json'})
    res.end(JSON.stringify({message: 'Route not found'}))
  }
})

server.listen(port, ()=>{
    console.log(`Server is running on port http://localhost:${port}`)
})