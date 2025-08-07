import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({ tasks, onTaskClick, onTaskDeleteClick }) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    const queryParams = new URLSearchParams();
    queryParams.set("title", task.title);
    queryParams.set("description", task.description);
    navigate(`/task?${queryParams.toString()}`);
  }

  return (
    <div>
      <ul className="space-y-4 p-6 bg-slate-200 rounded-lg shadow-lg">
        {tasks.map((task) => (
          <li
            className="p-4 display: flex flex-row justify-between items-center bg-white rounded-lg shadow hover:shadow-md transition-shadow gap-4"
            key={task.id}
          >
            <Button
              onClick={() => onTaskClick(task.id)}
              className={`w-full bg-slate-500 p-2 px-4 text-white text-left text-lg rounded-lg shadow-md hover:bg-slate-500 transition-colors${
                task.completed ? "line-through" : ""
              } hover:underline`}
            >
              {task.title}
            </Button>

            <Button onClick={() => onSeeDetailsClick(task)}>
              <ChevronRightIcon />
            </Button>
            <Button onClick={() => onTaskDeleteClick(task.id)}>
              <TrashIcon />
            </Button>
          </li>
        ))}
      </ul>
      {/* Aqui você pode adicionar a lógica para exibir as tarefas */}
    </div>
  );
}

export default Tasks;
