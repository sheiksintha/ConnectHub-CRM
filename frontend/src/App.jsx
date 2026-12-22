import Customers from "./pages/Customers";
import Leads from "./pages/Leads";
import Interactions from "./pages/Interactions";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import "./App.css";
function App() {
  return (
    <div className="app-container">

      <Sidebar />

      <main className="main-content">

        <Header />

        <div className="page-content">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/interactions" element={<Interactions />} />
          </Routes>

        </div>

      </main>

    </div>
  );
}

export default App;