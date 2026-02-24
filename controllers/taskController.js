import getTasks from '../data/getTasks.js';
import getTasksById from '../data/getTasksById.js';
import  createTask from '../data/createTasks.js';
import updateTask from '../data/updateTasks.js';
import deleteTask from '../data/deleteTasks.js';

// home page route to show all todos
export async function getAlltasks(  req, res){

    const tasks  = await getTasks();
    res.writeHead(200, {'Content-Type':'application/json'})
    res.end(JSON.stringify(tasks))
   
  
}



//   to add new todo
export async function addNewTask(req, res){
   
const body =[]
req.on('data', (chucnk)=>{
  body.push(chucnk)
})
req.on('end', async ()=>{
try{
  // make into one bigg buffer
  const task = JSON.parse(Buffer.concat(body).toString())
  const data = await createTask(task)
  res.writeHead(201, {'Content-Type':'application/json'})
  res.end(JSON.stringify(data))
}
catch(err){
  console.log("Error creating todo from the server.js: ", err)
  res.writeHead(400, {'Content-Type':'application/json'})
  res.end(JSON.stringify({message: 'Invalid request body'}))
}
})
     
    }
  // to get single todo by id
export async function getTaskById(req, res){
  

    const id = req.url.split('/')[2]
    const task = await getTasksById(id);
    if(!task){
      res.writeHead(404, {'Content-Type':'application/json'})
      res.end(JSON.stringify({message: `Task with id ${id} not found`}))
      return
    }
    res.writeHead(200, {'Content-Type':'application/json'})
    res.end(JSON.stringify(task))
  }
//   to update todo by id
export async function updateTaskById(req, res){
     const id = req.url.split('/')[2]
     const body = []
     req.on('data', (ch)=>{
      body.push(ch)
     })
     req.on('end', async()=>{
      try{
       const data = JSON.parse(Buffer.concat(body).toString())
       const updatedTask = await updateTask(id, data)
       res.writeHead(200, {'Content-Type':'application/json'})
       res.end(JSON.stringify(updatedTask))
      }
      catch(err){
        console.log("Error updating todo from the server.js: ", err)
        res.writeHead(400, {'Content-Type':'application/json'})
        res.end(JSON.stringify({message: 'Error updating todo'}))
      }
     })
  }
//   to delete todo by id
export async function deleteTaskById(req, res){
   const id = req.url.split('/')[2]
   const deletedTask = await deleteTask(id)
    if(deletedTask){
      console.log("Deleted task: ", deletedTask)
      res.writeHead(200, {'Content-Type':'application/json'})
      res.end(JSON.stringify(deletedTask))
    } else {
      console.log(`Task with id ${id} not found for deletion`)
      res.writeHead(404, {'Content-Type':'application/json'})
      res.end(JSON.stringify({message: `Task with id ${id} not found`}))
    }

}
