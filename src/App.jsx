import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Homepage/Homepage";
import { Navbar } from "./components/Navbar/Navbar";
import { Signup } from "./Pages/SignUp/Signup";
import { SignIn } from "./Pages/SignIn/SignIn";
import { UserAuthProvider } from "./Context/AuthContext/AuthContextProvider";
import { ProtectedRoutes } from "./components/ProtectedRoutes";
import { Dashboard } from "./Pages/Dashboard/Dashboard";
import { FAQPage } from "./Pages/FAQ/FAQPage.jsx";
import { DashboardLayout } from "./components/Dashboard/DashboardLayout/DashboardLayout.jsx";

function App() {
  return (
    <BrowserRouter>
      <UserAuthProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<SignIn />} />

          <Route element={<ProtectedRoutes />}>
            <Route path="/dashboard" element={<DashboardLayout />} />
            <Route path="/features" element={<Dashboard />} />
            <Route path="/howitworks" element={<Dashboard />} />
            <Route path="/faq" element={<FAQPage />} />
          </Route>
        </Routes>
      </UserAuthProvider>
    </BrowserRouter>
  );
}

export default App;
