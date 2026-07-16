import "./StatCard.css";

function StatCard({ title, value, description, icon, iconColor }) {
  return (
    <div className="stat-card">

      <div className="stat-top">

        <div
          className="stat-icon"
          style={{ backgroundColor: iconColor }}
        >
          {icon}
        </div>

        <h4>{title}</h4>

      </div>

      <h2>{value}</h2>

      <p>{description}</p>

    </div>
  );
}

export default StatCard;