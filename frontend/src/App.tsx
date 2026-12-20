import { BrowserRouter, Routes, Route } from "react-router";

import Home from "./components/pages/Home";
import Login from "./components/pages/Login";
import Projects from "./components/pages/Projects";
import Register from "./components/pages/Register";
import Settings from "./components/pages/Settings";
import NewProject from "./components/pages/NewProject";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/account" element={<Settings />} />
        <Route path="/projects/new" element={<NewProject />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
