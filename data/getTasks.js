import fs from 'fs/promises';

export default async function getTasks(){
    try {
        const tasks = await fs.readFile('./data/tasks.json', 'utf-8')
        return JSON.parse(tasks)
    }
    catch (error) {
        console.error('Error reading tasks:', error)
        return []
    }
}