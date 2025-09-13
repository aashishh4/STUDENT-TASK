import React from "react";
import axios from "axios";
import { Student } from "../App";
import { encryptData } from "../utils/crypto";

type Props = { students: Student[]; onChanged?: () => void };

const StudentList: React.FC<Props> = ({ students, onChanged }) => {
  const handleDelete = async (id?: number) => {
    if (!id) return;
    await axios.delete(`http://localhost:4000/students/${id}`);
    onChanged && onChanged();
  };

  const handleUpdatePassword = async (s: Student) => {
    const newPass = prompt("Enter new password", "1234");
    if (!newPass) return;
    const payload = { ...s, password: encryptData(newPass) } as any;
    await axios.put(`http://localhost:4000/students/${s.id}`, payload);
    onChanged && onChanged();
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Students</h3>
      <table border={1} cellPadding={8} style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.fullName}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
                <button onClick={() => handleUpdatePassword(s)}>
                  Change Password
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
