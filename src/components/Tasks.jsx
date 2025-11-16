import { ChevronRightIcon, Trash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Tasks(props) {
    const navigate = useNavigate();

    function onSeeDetailsClick(task){
        const query = new URLSearchParams();
        query.set("title", task.title)
        navigate(`/task?${query.toString()}`)
    }

    return (
        <div>
            <ul>
                {props.tasks.map((task) => (
                <li 
                    key={task.id}
                    className="flex justify-center gap-5 space-y-5">
                    <button 
                        onClick={() => props.onTaskClick(task.id)}
                        className={`p-3 w-80 rounded-xl bg-neutral-50! text-neutral-950
                        ${task.isCompleted ? "line-through" : ""} `}>
                        {task.title}
                    </button>
                    <button 
                        onClick={() => onSeeDetailsClick(task)}
                        className="h-12">
                        <ChevronRightIcon />
                    </button>
                    <button 
                        onClick={() => props.onDeleteTaskClick(task.id)}
                        className="h-12">
                        <Trash />
                    </button>
                </li>
                ))}
            </ul>
        </div>
    );
}

export default Tasks