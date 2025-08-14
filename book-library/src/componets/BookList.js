import "./Library.css";

export default function BookList({ books, onEdit, onDelete, onToggleAvailability }) {
    return (
        <div className="book-list">
            {books.map((book, i) => (
                <div className="book-card" key={i}>
                    <p><strong>{book.title}</strong> — {book.author}</p>
                    <p>Genre: {book.genre}</p>
                    <p>Year: {book.year}</p>
                    <p>Pages: {book.pages}</p>
                    <p style={{ color: book.available ? "green" : "red" }}>
                        {book.available ? "Avaible" : "Unavaible"}
                    </p>
                    <button onClick={() => onToggleAvailability(i)}>
                        {book.available ? "Lend" : "Return"}
                    </button>
                    <button onClick={() => onEdit(i)}>Edit</button>
                    <button onClick={() => onDelete(i)}>Delete</button>
                </div>
            ))}
        </div>
    );
}
