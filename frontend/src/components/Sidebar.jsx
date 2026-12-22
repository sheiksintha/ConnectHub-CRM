import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Target,
  MessageSquare,
  Building2
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <Building2 size={28} />
        <h2>ConnectHub</h2>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav className="sidebar-nav">

        <NavLink to="/" end>
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/customers">
          <Users size={19} />
          Customers
        </NavLink>

        <NavLink to="/leads">
          <Target size={19} />
          Leads
        </NavLink>

        <NavLink to="/interactions">
          <MessageSquare size={19} />
          Interactions
        </NavLink>

      </nav>

      <div className="sidebar-footer">
        <p>ConnectHub CRM</p>
        <small>Customer Management</small>
      </div>

    </aside>
  );
}

export default Sidebar;