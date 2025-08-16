import { useState } from "react"

const Form = () => {

    const [taskInput, setTaskInput] = useState('');
    const [priorityInput, setPriorityInput] = useState('baja'); // NUEVO: prioridad seleccionada en el formulario
    const [tasks, setTasks] = useState([]);
    const [filterPriority, setFilterPriority] = useState('todas'); // NUEVO: filtro de la lista
    console.log(tasks);

    const sendForm =(e) => {
        e.preventDefault(); //
        // Validación rápida: no permitir strings vacíos
        if (!taskInput.trim()) return;

        // Los puntos son una copia 
        // AHORA: guardamos un objeto con id, title y priority
        const newTask = {
            id: Date.now(), // id simple
            title: taskInput.trim(),
            priority: priorityInput, // baja | media | alta
        };

        setTasks([...tasks, newTask]);
        setTaskInput('') //Vacia el input 
        setPriorityInput('baja') // NUEVO: resetea el select

        console.log(taskInput)
    }

    const handleDelete = (id) => {
        // seguimos usando filter, pero ahora comparamos por id del objeto
        const taskFiltered = tasks.filter((task) => task.id !== id) 
        setTasks(taskFiltered)
    }

    // NUEVO: lista ya filtrada por prioridad
    const visibleTasks = tasks.filter(task => 
        filterPriority === 'todas' ? true : task.priority === filterPriority
    );
    
    return (
        //Trae el evento
        <>
        {/* NUEVO: Filtro de prioridad para la lista */}
        <div className="toolbar">
            <label>Filtrar por prioridad: </label>
            <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
            >
                <option value="todas">Todas</option>
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
            </select>
        </div>

        <form onSubmit={(e) => sendForm(e)}>
            {/* campo de texto */}
            <input
                onChange={(e) => setTaskInput(e.target.value)} //
                placeholder="Ingresa una tarea"
                value={taskInput}
            /> 

            {/* NUEVO: selector de prioridad para crear la tarea */}
            <select
                value={priorityInput}
                onChange={(e) => setPriorityInput(e.target.value)}
            >
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
            </select>

            <button type="submit">Agregar</button>
        </form>

        {/* Usamos la lista visible ya filtrada */}
        {visibleTasks.length > 0 && visibleTasks.map((task) => (
            <div key={task.id} className={`todo ${task.priority}`}>
                <li>
                    {task.title}
                    <span className="tag">{task.priority}</span>
                </li>
                <button onClick={() =>handleDelete(task.id)}>Delete</button>
            </div>
        ))}
        </>
    )
}

export default Form
