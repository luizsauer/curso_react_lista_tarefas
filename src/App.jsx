import { useEffect, useState } from "react";
import { v4 } from "uuid";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import Title from "./components/Title";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    // chamar api
    async function fetchTasks() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();

      setTasks(data.map((task) => ({ ...task, completed: task.completed })));
      // Você pode usar 'data' aqui, por exemplo, setTasks(data);
    }
    // fetchTasks();
  }, []);

  // Função para lidar com o clique em uma tarefa
  function onTaskClick(taskId) {
    // procura a tarefa clicada e alterna seu status
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed };
      }
      // Se não for a tarefa clicada, retorna a tarefa original
      return task;
    });
    setTasks(newTasks);
  }

  // Função para lidar com o clique no botão de deletar tarefa
  function onTaskDeleteClick(taskId) {
    // Filtra as tarefas para remover a tarefa com o ID especificado
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  // Função para lidar com o clique no botão de adicionar tarefa
  function onAddTask(title, description) {
    const newTask = {
      id: v4(), // Gera um ID único para a nova tarefa
      title,
      description,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen flex justify-center bg-slate-500 p-6">
      {/* <div className="w-full max-w-md mx-auto p-4 bg-white shadow-md rounded-lg"> */}
      <div className="w-[500px] h-auto flex flex-col gap-6">
        {/* <div className="w-full max-w-md mx-auto p-4 bg-white shadow-md rounded-lg"> */}
        <Title>Gerenciador de Tarefas</Title>
        <AddTask onAddTask={onAddTask} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onTaskDeleteClick={onTaskDeleteClick}
        />
      </div>
    </div>
  );
}

export default App;
