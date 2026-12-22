import { Bell, UserCircle } from "lucide-react";

function Header() {
  return (
    <header className="header">

      <div>
        <h2>Welcome to ConnectHub</h2>
        <p>Manage your customer relationships efficiently.</p>
      </div>

      <div className="header-actions">
        <Bell size={21} />
        <UserCircle size={30} />
        <span>Administrator</span>
      </div>

    </header>
  );
}

export default Header;