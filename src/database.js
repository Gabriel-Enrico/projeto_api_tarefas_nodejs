import { randomUUID } from 'node:crypto'

class Database {
  #tasks = []

  getAll(search) {
    if (search) {
      return this.#tasks.filter(task => {
        return (
          task.title.toLowerCase().includes(search.toLowerCase()) ||
          task.description.toLowerCase().includes(search.toLowerCase())
        )
      })
    }
    return this.#tasks
  }

  create({ title, description }) {
    const task = {
      id: randomUUID(),
      title,
      description,
      completed_at: null,
      created_at: new Date(),
      updated_at: new Date(),
    }
    this.#tasks.push(task)
    return task
  }

  findById(id) {
    return this.#tasks.find(task => task.id === id)
  }

  update(id, { title, description }) {
    const taskIndex = this.#tasks.findIndex(task => task.id === id)
    if (taskIndex < 0) return null

    const task = this.#tasks[taskIndex]

    this.#tasks[taskIndex] = {
      ...task,
      title: title ?? task.title,
      description: description ?? task.description,
      updated_at: new Date(),
    }

    return this.#tasks[taskIndex]
  }

  delete(id) {
    const taskIndex = this.#tasks.findIndex(task => task.id === id)
    if (taskIndex < 0) return null

    const [deleted] = this.#tasks.splice(taskIndex, 1)
    return deleted
  }

  toggleComplete(id) {
    const taskIndex = this.#tasks.findIndex(task => task.id === id)
    if (taskIndex < 0) return null

    const task = this.#tasks[taskIndex]
    const isCompleted = task.completed_at !== null

    this.#tasks[taskIndex] = {
      ...task,
      completed_at: isCompleted ? null : new Date(),
      updated_at: new Date(),
    }

    return this.#tasks[taskIndex]
  }
}

export const database = new Database()
