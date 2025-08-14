import { useState } from "react";
import "./Library.css";

export default function BookSearch({ onSearchChange, showUnavailable, onToggleUnavailable }) {
    const [text, setText] = useState("");
    const [field, setField] = useState("title");

    function handleChangeText(e) {
        setText(e.target.value);
        onSearchChange(e.target.value, field);
    }
    function handleChangeField(e) {
        setField(e.target.value);
        onSearchChange(text, e.target.value);
    }

    return (
        <div className="book-search">
            <select value={field} onChange={handleChangeField}>
                <option value="title">Title</option>
                <option value="genre">Genre</option>
                <option value="author">Author</option>
                <option value="pages">Page count</option>
            </select>
            <input type="text" value={text} onChange={handleChangeText} />
            <label>
                <input
                    type="checkbox"
                    checked={showUnavailable}
                    onChange={e => onToggleUnavailable(e.target.checked)}
                /> Show unavaible
            </label>
        </div>
    );
}