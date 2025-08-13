import { useState } from "react";
import searchIcon from "./icon-search.svg";
import styles from "./SearchForm.module.css";

export default function SearchForm() {
    const [value, setValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Отправляем на бэк:", value);
        // позже сюда добавить fetch или axios для отправки
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <img src={searchIcon} alt="icon" className={styles.icon} />
            <input
                type="text"
                placeholder="Умный поиск"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={styles.input}
            />
        </form>
    );
}
