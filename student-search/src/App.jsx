import React, { useState } from "react";

function App() {
  const students = [
    { name: "Keerthana", roll: "101" },
    { name: "Sadvika", roll: "102" },
    { name: "Namrata", roll: "103" },
    { name: "Pavani", roll: "104" },
    { name: "Chandu", roll: "105" },
    { name: "Tarun", roll: "106" },
    { name: "Hasini", roll: "107" },
    { name: "Vyshnavi", roll: "108" },
    { name: "Chandini", roll: "109" },
    { name: "Harsha", roll: "110" },
    { name: "Prasanna", roll: "111" },
    { name: "Siri", roll: "112" },
    { name: "Akhila", roll: "113" },
    { name: "Monika", roll: "114" },
    { name: "Rohith", roll: "115" },
  ];

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.roll.includes(search)
  );

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        background: "#f3f4f6",
        minHeight: "100vh"
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          🔍 Live Search Filter – Student List
        </h2>

        <input
          type="text"
          placeholder="Search by name or roll number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "20px",
            outline: "none"
          }}
        />

        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s, index) => (
              <li
                key={index}
                style={{
                  padding: "12px",
                  marginBottom: "10px",
                  background: "#f9fafb",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb"
                }}
              >
                <strong>{s.name}</strong> — Roll No: {s.roll}
              </li>
            ))
          ) : (
            <p
              style={{
                textAlign: "center",
                padding: "12px",
                background: "#fff0f0",
                color: "#d00",
                borderRadius: "8px",
                border: "1px solid #f5c2c2"
              }}
            >
              ❌ No student found with that name or roll number.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
