import React from "react";

const StudentTable = () => {
  const students = [
    { name: "Alice", mark: 90 },
    { name: "Bob", mark: 72 },
    { name: "Charlie", mark: 45 },
    { name: "David", mark: 25 }
  ];

  const getRowColor = (mark) => {
    if (mark > 85) return "green";
    if (mark > 60) return "yellow";
    if (mark > 30) return "red";
    return "#f2f2f2";
  };

  const getStatus = (mark) => {
    return mark >= 40 ? "Pass" : "Fail";
  };

  return (
    <div style={{ padding: "20px" }}>
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Mark</th>
            <th>Percentage</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => {
            const percentage = `${student.mark}%`;

            return (
              <tr
                key={index}
                style={{ backgroundColor: getRowColor(student.mark) }}
              >
                <td>{student.name}</td>
                <td>{student.mark}</td>
                <td>{percentage}</td>
                <td>{getStatus(student.mark)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
