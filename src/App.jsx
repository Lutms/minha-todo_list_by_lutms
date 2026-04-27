import { useState } from 'react';
import FormularioTarefa from './components/FormularioTarefa';
import ListaTarefas from './components/ListaTarefas';
import './App.css';

function App() {
    const [tarefas, setTarefas] = useState([]);
    const [input, setInput] = useState('');

    function adicionarTarefa() {
        if (input.trim() !== '') {
            const novaTarefa = {
                id: Date.now(),
                texto: input
            };

            setTarefas([...tarefas, novaTarefa]);
            setInput('');
        }
    }

    function removerTarefa(id) {
        const novaLista = tarefas.filter((tarefa) => tarefa.id !== id);
        setTarefas(novaLista);
    }

    return (
        <main className="app">
            <section className="container">
                <h1>Minha Lista de Tarefas</h1>
                <p className="subtitulo">
                    Vamos iniciar um projetinho fellas?
                </p>

                <FormularioTarefa
                    input={input}
                    setInput={setInput}
                    adicionarTarefa={adicionarTarefa}
                />

                <ListaTarefas
                    tarefas={tarefas}
                    removerTarefa={removerTarefa}
                />
            </section>
        </main>
    );
}

export default App;