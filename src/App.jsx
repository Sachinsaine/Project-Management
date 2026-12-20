import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Homepage/Homepage";
import { Navbar } from "./components/Navbar/Navbar";
import { Signup } from "./Pages/SignUp/Signup";
import { SignIn } from "./Pages/SignIn/SignIn";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-up" element={<Signup />} />
        <Route path="/sign-in" element={<SignIn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
