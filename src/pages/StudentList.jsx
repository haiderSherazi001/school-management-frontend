import { useEffect, useState } from "react";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/students")
      .then((response) => response.json())
      .then((data) => {
        console.log(data); 
        setStudents(data.students); 
        setLoading(false); 
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading students...</div>;
  }

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>🎓 Student List</h1>

      <table
        border="1"
        cellPadding="10"
        style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}
      >
        <thead>
          <tr style={{ background: "#f4f4f4", textAlign: "left" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Class</th>
            <th>Roll Number</th>
            <th>Guardian</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              {/* We use optional chaining (?.) just in case data is missing */}
              <td>
                <strong>{student.user?.name}</strong>
              </td>
              <td>{student.class?.name}</td>
              <td>{student.roll_number}</td>
              <td>{student.guardian_name}</td>
              <td>{student.guardian_phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
