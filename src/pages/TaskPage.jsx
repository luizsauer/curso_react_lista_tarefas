import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import Title from "../components/Title";

function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title") || "Tarefas";
  const description = searchParams.get("description") || "Descrição da tarefa";
  return (
    <div className="h-screen w-screen  bg-slate-500 p-6 flex justify-center">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative">
          <Button
            onClick={() => navigate("/")}
            className="absolute left-0 top-5 bg-slate-400 p-2 rounded-lg shadow-md hover:bg-slate-500 transition-colors"
          >
            <ChevronLeftIcon className="w-3 h-3 text-slate-600" />
          </Button>
        </div>
        <Title>Detalhes da Tarefa</Title>

        <div className="bg-slate-200 p-4 rounded-lg shadow-lg">
          <h2 className="text-lg font-semibold">Título: {title}</h2>
          <p className="text-md">Descrição: {description}</p>
          <p className="text-lg font-semibold text-red-300">
            Status:{" "}
            {searchParams.get("completed") === "true"
              ? "Concluída"
              : "Pendente"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
