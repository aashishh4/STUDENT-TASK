import React, { useState, useEffect } from "react";
import LoginForm from "./Component/LoginForm";
import StudentForm from "./Component/StudentForm";
import StudentList from "./Component/StudentList";
// import { decryptData } from "./utils/crypto";
import axios from "axios";

export type Student = {
  id?: number;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  course: string;
  password: string;
};

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [students, setStudents] = useState<Student[]>([]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:4000/students");
      const dec = res.data.map((s: any) => ({
        ...s,
        password: decryptData(s.password),
      }));
      setStudents(dec);
    } catch (err) {
      console.error("fetch error", err);
    }
  };

  useEffect(() => {
    if (loggedIn) fetchStudents();
  }, [loggedIn]);

  if (!loggedIn) return <LoginForm onLogin={() => setLoggedIn(true)} />;

  return (
    <div style={{ padding: 20 }}>
      <h1>Student Dashboard</h1>
      <button onClick={() => setLoggedIn(false)}>Logout</button>

      <StudentForm onCreated={fetchStudents} />
      <StudentList students={students} onChanged={fetchStudents} />
    </div>
  );
}

export default App;
