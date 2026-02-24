import fs from 'fs/promises';

export default async function getTasksById(id){
    try{
        const tasks = await fs.readFile('./data/tasks.json', 'utf-8')
        return JSON.parse(tasks).find(task => task.id === Number(id))
    }
    catch (error) {
        console.error('Error reading tasks per 1:', error)
        return null
    }
}
