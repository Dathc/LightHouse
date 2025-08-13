import { Outlet } from "react-router-dom";
import Header from "./components/header/Header";
import "./App.css";
// import Calendar from "./pages/HomePage/components/calendar/Calendar";

function App() {
  return (
    <div className="container">
      <Header />

      <main>
        {/* <Calendar /> */}
        <Outlet />
      </main>
    </div>
  );
}

export default App;
