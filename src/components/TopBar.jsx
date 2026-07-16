import "./TopBar.css";

function TopBar({ search, setSearch }) {
  return (
    <header className="topbar">

      <div>
        <h1>Dashboard</h1>
        <p>Welcome back, Admin 👋</p>
      </div>


      <div className="topbar-right">

        <input
          type="text"
          placeholder="🔍 Search learners..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


        <button className="notification-btn">
          🔔
        </button>


        <div className="profile">

          <div className="avatar">
            A
          </div>

          <span>Admin</span>

        </div>


      </div>

    </header>
  );
}

export default TopBar;