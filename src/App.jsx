import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentList from "./pages/StudentList";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          padding: "15px",
          background: "#f0f0f0",
          borderBottom: "1px solid #ccc",
        }}
      >
        <Link to="/" style={{ marginRight: "15px", fontWeight: "bold" }}>
          Login
        </Link>
        <Link
          to="/dashboard"
          style={{ marginRight: "15px", fontWeight: "bold" }}
        >
          Dashboard
        </Link>
        <Link to="/students" style={{ fontWeight: "bold" }}>
          Students
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/students" element={<StudentList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
