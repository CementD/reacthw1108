import { useState, useEffect } from "react";

export default function BookForm({ onSend, editData }) {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [genre, setGenre] = useState("");
    const [year, setYear] = useState("");
    const [pages, setPages] = useState("");

    useEffect(() => {
        if (editData) {
            setTitle(editData.title);
            setAuthor(editData.author);
            setGenre(editData.genre);
            setYear(editData.year);
            setPages(editData.pages);
        }
    }, [editData]);

    function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim()) return;
        onSend({
            title,
            author,
            genre,
            year,
            pages,
            available: editData ? editData.available : true
        });
        setTitle("");
        setAuthor("");
        setGenre("");
        setYear("");
        setPages("");
    }

    return (
        <form className="book-form" onSubmit={handleSubmit}>
            <label>Title:
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
            </label>
            <label>Author:
                <input type="text" value={author} onChange={e => setAuthor(e.target.value)} />
            </label>
            <label>Genre:
                <input type="text" value={genre} onChange={e => setGenre(e.target.value)} />
            </label>
            <label>Year:
                <input type="text" value={year} onChange={e => setYear(e.target.value)} />
            </label>
            <label>Pages:
                <input type="text" value={pages} onChange={e => setPages(e.target.value)} />
            </label>
            <button type="submit">{editData ? "Edit" : "Add"}</button>
        </form>
    );
}
