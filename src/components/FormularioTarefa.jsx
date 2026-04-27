import './FormularioTarefa.css';

function FormularioTarefa({ input, setInput, adicionarTarefa }) {
    return (
        <div className="formulario">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite uma nova tarefa"
            />
            <button onClick={adicionarTarefa}>Adicionar</button>
        </div>
    );
}

export default FormularioTarefa;