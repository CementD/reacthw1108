import { useEffect, useState } from "react";
import BookForm from "./BookForm";
import BookList from "./BookList";
import BookSearch from "./BookSearch";

export default function Library() {
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [currentBook, setCurrentBook] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [searchBy, setSearchBy] = useState("title");
    const [showUnavailable, setShowUnavailable] = useState(false);

    useEffect(() => {
        let results = books.filter(book => {
            if (showUnavailable) return !book.available;
            if (!book.available) return false;
            if (searchBy === "title") return book.title.toLowerCase().includes(searchText.toLowerCase());
            if (searchBy === "genre") return book.genre.toLowerCase().includes(searchText.toLowerCase());
            if (searchBy === "author") return book.author.toLowerCase().includes(searchText.toLowerCase());
            if (searchBy === "pages") return String(book.pages).includes(searchText);
            return true;
        });
        setFilteredBooks(results);
    }, [books, searchText, searchBy, showUnavailable]);

    function handleSend(data) {
        if (currentBook !== null) {
            let updated = books.map((b, i) => (i === currentBook ? data : b));
            setBooks(updated);
            setCurrentBook(null);
        } 
        else {
            setBooks([...books, data]);
        }
    }

    function handleEdit(i) {
        setCurrentBook(i);
    }

    function handleDelete(i) {
        setBooks(books.filter((_, idx) => idx !== i));
        if (i === currentBook) {
            setCurrentBook(null);
        }
    }

    function handleSearchChange(text, field) {
        setSearchText(text);
        setSearchBy(field);
    }

    function toggleAvailability(i) {
        setBooks(books.map((b, idx) => idx === i ? { ...b, available: !b.available } : b));
    }

    return (
        <>
            <h2>Library</h2>
            <BookSearch
                onSearchChange={handleSearchChange}
                showUnavailable={showUnavailable}
                onToggleUnavailable={setShowUnavailable}
            />
            <BookForm
                onSend={handleSend}
                editData={currentBook !== null ? books[currentBook] : null}
            />
            <BookList
                books={filteredBooks}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleAvailability={toggleAvailability}
            />
        </>
    );
}
