import React, { useState } from "react";

const SortableTable = () => {
  const employees = [
    { name: "emp1", department: "HR", salary: 50000 },
    { name: "emp2", department: "IT", salary: 70000 },
    { name: "emp3", department: "Finance", salary: 60000 },
    { name: "emp4", department: "IT", salary: 75000 },
    { name: "emp5", department: "HR", salary: 55000 },
  ];

  const [data, setData] = useState(employees);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const sortTable = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <div className="table-container">
      <table className="sortable-table">
        <thead>
          <tr>
            <th className="clickable" onClick={() => sortTable("name")}>
              Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th className="clickable" onClick={() => sortTable("department")}>
              Department {sortConfig.key === "department" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th className="clickable" onClick={() => sortTable("salary")}>
              Salary {sortConfig.key === "salary" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, index) => (
            <tr key={index} className={index % 2 === 0 ? "row-even" : "row-odd"}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SortableTable;