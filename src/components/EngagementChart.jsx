import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./EngagementChart.css";


function EngagementChart() {

  const data = [
    { week: "Week 1", learners: 40 },
    { week: "Week 2", learners: 55 },
    { week: "Week 3", learners: 45 },
    { week: "Week 4", learners: 70 },
    { week: "Week 5", learners: 85 },
  ];


  return (
    <div className="chart-card">

      <h2>Engagement Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="week" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="learners"
            stroke="#2563eb"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}


export default EngagementChart;