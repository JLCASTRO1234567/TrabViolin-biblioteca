import { useState } from 'react'
import './index.css'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ReservationPanel from './components/ReservationForm'
import Footer from './components/Footer'
import { generos, livros } from './data/Livros'
import { eventBus } from './lib/eventBus'

function App() {
onst [emprestimos, setEmprestimos] = useState([])
  const [buscaGenero, setBuscaGenero] = useState('todos')
  const livroBuscar = buscaGenero == 'todos' ? livros : livros.filter((L) => L.genero == buscaGenero)

  function emprestar(livro){
    if (emprestimos.includes(livro)){
      return console.log("esse livro já foi emprestado!")
    }else{
      setEmprestimos([...emprestimos, livro])
      eventBus.emitir('atividade', `livro emprestado: ${livro.titulo} `)
    }
  }

  function devolucao(idLivro){
    setEmprestimos((livro) => livro.filter((L) => idLivro !== L.id))
  }
  
  return (
    <>
      <Header emprestimo={emprestimos.length}></Header>
      <main>
        <FilterBar generos={generos} generoBuscar={buscaGenero} setBuscaGenero={setBuscaGenero}></FilterBar>
      </main>
    </>
  )
}

export default App