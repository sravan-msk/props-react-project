import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [employeeData, setEmployeeData] = useState([]);

  useEffect(() => {
    fetch("/employeeData.json")
      .then((response) => response.json())
      .then((data) => setEmployeeData(data));
  }, []);
  return (
    <div className="container">
      {employeeData.map((employee) => {
        return (
          <div key={employee.employeeId} className="employee-box">
            <div className="img-box">
              <img src={employee.profileUrl} />
            </div>
            <h3>{employee.name}</h3>
            <p>{employee.jobRole}</p>
            <div>
              {employee.techStacks.map((tech, idx) => {
                return (
                  <span key={idx} className="tech">
                    {tech}
                  </span>
                );
              })}
            </div>
            <p>{employee.about}</p>
            <button className="btn">VIEW PROFILE</button>
          </div>
        );
      })}
    </div>
  );
}

export default App;
