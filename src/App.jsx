import { BrowserRouter } from "react-router-dom";
import "./App.css";
import HomePage from "./components/pages/Homepage/Homepage";

function App() {
  return (
    <BrowserRouter>
      <HomePage />
    </BrowserRouter>
  );
}

export default App;
