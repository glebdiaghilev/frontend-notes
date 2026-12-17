import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "../SearchTaskForm"
import TodoInfo from "./TodoInfo"
import TodoList from "./TodoList"
import Button from "../Button/Button"
import { TasksContext } from "../../context/TasksContext"
import { useContext } from "react"
import styles from './Todo.module.scss'

const Todo = () => {
  const { firstIncompleteTaskRef } = useContext(TasksContext)
    
  return (
    <div className={styles.todo}>
      <h1 className={styles.title}>To Do List</h1>
      <AddTaskForm styles={styles} />
      <SearchTaskForm styles={styles} />
      <TodoInfo styles={styles} />
      <Button 
        onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({ behavior: 'smooth' })}
      >
        show first incomplete task
      </Button>
      <TodoList styles={styles} />
    </div>
  )
}

export default Todo