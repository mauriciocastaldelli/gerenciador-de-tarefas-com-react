import { useState } from "react";

function AddTasks(props) {
    const [title, setTitle] = useState("");
   
    return (
        <div className="flex flex-col max-h-[200px] place-content-between min-w-[400px] bg-neutral-50 text-neutral-950 rounded-xl p-10 gap-10">
            <input 
                className="border border-neutral-800 rounded p-3 w-full"
                type="text" 
                value={title}
                onChange={(event) => {
                    setTitle(event.target.value)
                }}
                placeholder="Título da tarefa">
            </input>
            <button 
                onClick={() => {

                    if (!title.trim()) {
                        return alert("Preencha o título da tarefa!");
                    }

                    props.onAddTaskSubmit(title)
                    setTitle("");
                }}
                className="text-neutral-50">
                Adicionar tarefa
            </button>
        </div>
    );
}

export default AddTasks