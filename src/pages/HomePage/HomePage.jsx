import NewRequest from "./components/NewRequest/NewRequest";
import SearchForm from "./components/SearchForm/SearchForm";
import styles from "./homepage.module.css";
import Calendar from "./components/calendar/Calendar";

const HomePage = () => {
  return (
    <div className={styles.homepage}>
      <p className={styles.greet}>Мария, добро пожаловать!</p>
      <SearchForm />
      <NewRequest />
      <Calendar />
    </div>
  );
};

export default HomePage;
