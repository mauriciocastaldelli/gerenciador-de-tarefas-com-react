import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

function TaskPage() {
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");

    const navigate = useNavigate();

    return (
        <div>
            <div className="max-w-[800px] bg-neutral-50 text-neutral-950 p-15 rounded-4xl flex flex-col gap-8">
                <div className="flex gap-5">
                    <button onClick={() => navigate(-1)}
                        className="bg-transparent! hover:border-black!">
                        <ChevronLeftIcon />
                    </button>
                    <h1 className="font-semibold text-start truncate text-5xl!">Tarefa: {title}</h1>
                </div>
                <hr />
                <p className="text-lg text-justify indent-10">
                    Lorem ipsum dolor sit amet, consectetur 
                    adipiscing elit. Nunc blandit lorem 
                    laoreet lacus pellentesque tempor. 
                    Aliquam nec velit tincidunt ipsum 
                    viverra dignissim. Donec mollis, 
                    diam a semper euismod, diam leo 
                    congue erat, ut elementum nulla lorem 
                    eu lacus. Vivamus iaculis urna eget 
                    efficitur posuere. Phasellus odio lacus, 
                    porta in auctor vel, accumsan sit amet 
                    purus. Pellentesque habitant morbi 
                    tristique senectus et netus et malesuada 
                    fames ac turpis egestas. Mauris lacinia 
                    sit amet mi nec vehicula. Ut et pretium 
                    enim. Ut id vulputate quam. Sed tincidunt 
                    sapien dignissim eros pharetra, ac 
                    sagittis turpis luctus. Cras maximus 
                    tempus sagittis.
                </p>
            </div>    
        </div>    
    );
}

export default TaskPage;