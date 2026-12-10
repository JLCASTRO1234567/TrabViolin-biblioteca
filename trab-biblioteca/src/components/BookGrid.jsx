import BookCard from "./BookCard";

export default function BookGrid ({livros, emprestimosFeitos, funcEmprestar}){
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 m-8">
            {
                livros.map((livro) => (
                    <BookCard
                    key={livro.id}
                    livro={livro}
                    emprestimosFeitos={emprestimosFeitos.includes(livro)}
                    funcEmprestar={funcEmprestar}
                    ></BookCard>
                ))
            }
        </section>
    )
}