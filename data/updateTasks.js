import fs from 'fs/promises'
export default async function updateTask(id, updatedTask){
try{
   // read files
 const readTask = await fs.readFile('./data/tasks.json', 'utf8')
//  change to array of objects/string
 const tasks = JSON.parse(readTask)
//  id is string, but we need to compare with number, so we convert it to number
 const ids = Number(id)
//  find index of the task to update
 const index = tasks.findIndex(task => task.id === ids)
 if(index === -1){
   console.log(`Task with id ${id} not found`)
   return null
 }
 else {
   tasks[index] = {...tasks[index], ...updatedTask}
   await fs.writeFile('./data/tasks.json', JSON.stringify(tasks, null, 2), 'utf8')
   return tasks[index]
 }

}

catch(err){
   return console.log("Error updating a task: ", err)
}
}