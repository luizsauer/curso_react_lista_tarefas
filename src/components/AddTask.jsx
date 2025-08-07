import { useState } from "react";
import Button from "./Button";
import Input from "./Input";

function AddTask({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-lg shadow-lg">
      <Input
        type="text"
        placeholder="Título da tarefa"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Descrição da tarefa"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Button
        onClick={() => {
          if (!title.trim() || !description.trim())
            return alert("Por favor, preencha todos os campos.");
          onAddTask(title, description);
          setTitle("");
          setDescription("");
        }}
      >
        Adicionar Tarefa
      </Button>
    </div>
  );
}

export default AddTask;
