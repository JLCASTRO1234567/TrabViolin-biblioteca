import { useState } from "react"
import { consultar } from "../lib/consulta"

export default function BookCard ({livro, emprestimosFeitos, funcEmprestar}){
    const { titulo, autor, genero, paginas, disponivel} = livro
    const botaoDesabilitado = !disponivel || emprestimosFeitos
    const botaoEmprestimo = emprestimosFeitos ? 'Já foi emprestado.' : disponivel ? 'emprestar' : 'indisponível no momento.'
    const [consulta, setConsulta ] = useState(null)
    
    async function consultaDisponivel() {
        setConsulta('load')
        const resultado = await consultar(livro)
        setConsulta(resultado && !emprestimosFeitos)
    }


    return (
        <article className="group rounded-b-md bg-gray-100 border-4 border-purple-900 p-4 hover:shadow-lg">
            <div className="flex items-center justify-center">
                <span className="text-2xl font-bold">Placeholder</span>
            </div>
            <div className="flex flex-col items-center">
                <h2 className="font-semibold">{titulo}</h2>
                <span>autor: {autor}</span>
                <span>gênero: {genero}</span>
                <span>número de paginas: {paginas}</span>
                <button
                onClick={() => funcEmprestar(livro)}
                disabled={botaoDesabilitado}
                className="mt-2.5 bg-gray-600 rounded-2xl px-4 py-2 text-white hover:bg-gray-400 focus:outline-2outline-gray-600 disabled:cursor-not-allowed"
                >{botaoEmprestimo}</button>
                <button
                onClick={() => consultaDisponivel()}
                className="mt-2.5 bg-gray-600 rounded-2xl px-4 py-2 text-white hover:bg-gray-400"
                >
                {consulta === 'load' ? 'Carregando...' : 'Consultar disponibilidade'}
                </button>
                {consulta == true && <p className="text-sm text-green-400">*Disponível para empréstimo</p>}
                {consulta == false && <p className="text-sm text-red-400">*Indisponível no momento</p>}
            </div>
        </article>
    )
}