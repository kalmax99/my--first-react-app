import { useState } from "react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import LearnerTable from "./components/LearnerTable";
import EngagementChart from "./components/EngagementChart";
import RiskChart from "./components/RiskChart";
import Nudges from "./components/Nudges";
import TopBar from "./components/TopBar";

import "./App.css";


function App() {

  const [search, setSearch] = useState("");


  return (
    <div className="app">

      <Sidebar />


      <main className="content">

        <TopBar 
          search={search}
          setSearch={setSearch}
        />


        <div className="stats-container">

          <StatCard
            title="At-risk learners"
            value="48"
            description="+12 today"
            icon="⚠️"
            iconColor="#FEE2E2"
          />


          <StatCard
            title="Returned in 48 hrs"
            value="14"
            description="29% success rate"
            icon="👥"
            iconColor="#DBEAFE"
          />


          <StatCard
            title="Weekly logins"
            value="+15%"
            description="Compared to last week"
            icon="📈"
            iconColor="#DCFCE7"
          />


          <StatCard
            title="Admin review time"
            value="3 min"
            description="Average"
            icon="⏱️"
            iconColor="#FEF3C7"
          />

        </div>


        <LearnerTable search={search} />


        <div className="charts-container">

          <EngagementChart />

          <RiskChart />

        </div>


        <Nudges />


      </main>

    </div>
  );
}


export default App;