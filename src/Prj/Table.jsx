import { useEffect, useState } from "react";

export const Table = ({ onEdit }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("members")) || [];
    setUsers(saved);
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this record?")) return;

    const filtered = users.filter((u) => u.id !== id);
    setUsers(filtered);
    localStorage.setItem("members", JSON.stringify(filtered));
  };

  return (
    <div className="table-container">
      <h2>Registered Members</h2>

      {users.length === 0 ? (
        <p>No records found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Phone</th>
              <th>Class</th>
              <th>Membership</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.age}</td>
                <td>{u.phone}</td>
                <td>{u.yogaClass}</td>
                <td>{u.membership}</td>
                <td>
                  <button onClick={() => onEdit(u)}>Edit</button>
                  <button onClick={() => handleDelete(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
