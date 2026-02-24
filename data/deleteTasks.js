import fs from 'fs/promises'
export default async function deleteTask(id){
try{
   const readTask = await fs.readFile('./data/tasks.json', 'utf8')
   const tasks = JSON.parse(readTask)

   const deleteId = Number(id);

   if(isNaN(deleteId)){
    return console.log("Invalid id: ", id)
   }


   const index = tasks.findIndex(task => task.id === deleteId)
   if(index === -1){
    return console.log(`Task with id ${id} not found`)
    
   }
   else{
    const deleted = tasks.splice(index, 1)
    await fs.writeFile('./data/tasks.json', JSON.stringify(tasks, null, 2), 'utf8')
    return deleted[0]
   }
}
catch(err){
    console.log("Error deleting a task: ", err)
    return null
}
}