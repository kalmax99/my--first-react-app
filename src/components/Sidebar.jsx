import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div>

        <div className="logo">
          <h2>MomentumIQ</h2>
          <p>Keep the spark from fading</p>
        </div>

        <ul className="menu">

          <li className="active">📊 Dashboard</li>

          <li>⚠️ At-Risk Learners</li>

          <li>🔔 Nudges</li>

          <li>📈 Outcomes</li>

          <li>⚙️ Settings</li>

        </ul>

      </div>

      <div className="profile">

        <div className="avatar">
          A
        </div>

        <div>
          <strong>Admin</strong>
          <p>Administrator</p>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;