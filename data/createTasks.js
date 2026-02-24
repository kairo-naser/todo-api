import fs from 'fs/promises'

export default  async function createTask(todo){
  try{
//    read files
const readTask = await fs.readFile('./data/tasks.json', 'utf8')
const task = readTask ? JSON.parse(readTask) : []
task.push(todo)
await  fs.writeFile('./data/tasks.json', JSON.stringify(task, null, 2), 'utf8')
return task
  }
  catch(error){
    console.log("Error creating a task: ", error)
    return null
  }
}