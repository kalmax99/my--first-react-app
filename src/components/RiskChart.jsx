import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "./RiskChart.css";


function RiskChart() {

  const data = [
    {
      name: "High Risk",
      value: 48,
    },
    {
      name: "Medium Risk",
      value: 32,
    },
    {
      name: "Low Risk",
      value: 20,
    },
  ];


  return (
    <div className="risk-chart-card">

      <h2>Risk Distribution</h2>


      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
          >

            <Cell fill="#dc2626" />
            <Cell fill="#d97706" />
            <Cell fill="#16a34a" />

          </Pie>


          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>


    </div>
  );
}


export default RiskChart;