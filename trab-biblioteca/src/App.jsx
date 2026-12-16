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
  const [emprestimos, setEmprestimos] = useState([])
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