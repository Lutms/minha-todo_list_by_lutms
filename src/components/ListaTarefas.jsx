import './ListaTarefas.css';

function ListaTarefas({ tarefas, removerTarefa }) {
    if (tarefas.length === 0) {
        return (
            <div className="vazio">
                <p>Nenhuma tarefa adicionada ainda.</p>
            </div>
        );
    }

    return (
        <ul className="lista">
            {tarefas.map((tarefa) => (
                <li key={tarefa.id} className="item">
                    <span>{tarefa.texto}</span>
                    <button onClick={() => removerTarefa(tarefa.id)}>
                        Remover
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default ListaTarefas;