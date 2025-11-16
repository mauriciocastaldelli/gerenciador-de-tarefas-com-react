import { useEffect, useState } from 'react'
import './App.css'
import Tasks from './components/Tasks'
import AddTasks from './components/AddTask';
import Teste from './components/Teste';

function App() {

  // State
  const[message, setMessage] = useState("Olá!");

  function alternarMensagem(){
    if(message == "Mensagem 1"){
      setMessage("Mensagem 2");
    } else if (message == "Mensagem 2") {
      setMessage("Mensagem 1");
    } else {
      setMessage("Mensagem 1");
    }
  }

  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  function onTaskClick(taskId){
    const newTasks = tasks.map((task) => {
        if(task.id === taskId){
          return {...task, isCompleted: !task.isCompleted };
        }

        return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter(task => task.id !== taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title){
    const newTask = {
      id: crypto.randomUUID(),
      title,
      isCompleted: false
    }
    setTasks([...tasks, newTask]);
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks]);

  useEffect(() => {
    async function fetchTasks() {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5',
        { method: "GET" }
      );
      const data = await response.json();
      setTasks(data);
    }

    fetchTasks();

  }, []); // quando o segundo parametro for uma lista, só executa a função uma vez, quando o usuário abre a página

  return (
    <div>
      <div>
        {/* <Teste /> */}
        <h2 className="my-5 text-2xl">{message}</h2>
        <button
          className="mb-10"
          onClick={alternarMensagem}>
          Mudar mensagem
        </button>
      </div>
      <hr/>
      <div>
        <h1 className="my-10 font-bold">Gerenciador de Tarefas</h1>
          <div className="flex gap-10 justify-center">
            <AddTasks onAddTaskSubmit={onAddTaskSubmit}/>
            <Tasks tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick} />
          </div>
      </div>
    </div>
  );
}

export default App
