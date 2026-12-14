import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Homepage/Homepage";
import { Navbar } from "./components/Navbar/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Home />
    </BrowserRouter>
  );
}

export default App;
