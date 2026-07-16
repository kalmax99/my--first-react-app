import "./LearnerTable.css";

function LearnerTable({ search }) {

  const learners = [
    {
      name: "Aisha K.",
      competency: "42%",
      active: "5 days ago",
      risk: "High",
    },
    {
      name: "Brian M.",
      competency: "68%",
      active: "Yesterday",
      risk: "Medium",
    },
    {
      name: "Sarah L.",
      competency: "85%",
      active: "Today",
      risk: "Low",
    },
  ];


  const filteredLearners = learners.filter((learner) =>
    learner.name.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className="table-card">

      <h2>At-Risk Learners</h2>


      <table>

        <thead>
          <tr>
            <th>Learner</th>
            <th>Competency</th>
            <th>Last Active</th>
            <th>Risk</th>
            <th>Action</th>
          </tr>
        </thead>


        <tbody>

          {filteredLearners.map((learner, index) => (

            <tr key={index}>

              <td>{learner.name}</td>

              <td>{learner.competency}</td>

              <td>{learner.active}</td>

              <td>
                <span className={`risk ${learner.risk.toLowerCase()}`}>
                  {learner.risk}
                </span>
              </td>

              <td>
                <button>
                  Send Nudge
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}


export default LearnerTable;