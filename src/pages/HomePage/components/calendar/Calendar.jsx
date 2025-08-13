import { useState } from "react";
import styles from "./calendar.module.css";

export default function Calendar() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);

  const startOfWeek = new Date(currentDate);
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + 1); // Пн

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return date;
  });

  const goPrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const goNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const isToday = (date) => date.toDateString() === today.toDateString();

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button onClick={goPrevWeek} className={styles.navBtn}>
          ‹
        </button>
        <div className={styles.monthYear}>
          {currentDate
            .toLocaleString("ru-RU", { month: "long", year: "numeric" })
            .toUpperCase()}
        </div>
        <button onClick={goNextWeek} className={styles.navBtn}>
          ›
        </button>
      </div>

      <div className={styles.week}>
        {weekDays.map((date) => (
          <div
            key={date}
            className={`${styles.day} ${isToday(date) ? styles.today : ""}`}
          >
            <div className={styles.date}>{date.getDate()}</div>
            <div className={styles.weekday}>
              {date.toLocaleString("ru-RU", { weekday: "short" }).toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.emptyState}>
        <div className={styles.icon}>📅</div>
        <b>Пока нет мероприятий</b>
        <span>Тут будет отображаться история мероприятий</span>
      </div>
    </div>
  );
}
