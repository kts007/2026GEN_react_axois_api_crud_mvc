import React from 'react';

const UserTable = ({ users, editingUser, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="crud-table">
        <thead>
          <tr>
            <th className="col-id">ID</th>
            <th className="col-fname">First Name</th>
            <th className="col-lname">Last Name</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-row">
                No records found. Add a new user above.
              </td>
            </tr>
          ) : (
            users.map((user) => {
              const isEditing = editingUser && editingUser.id === user.id;
              return (
                <tr key={user.id} className={isEditing ? 'row-editing' : ''}>
                  <td>{user.id}</td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="btn btn-edit"
                        onClick={() => onEdit(user)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-delete"
                        onClick={() => onDelete(user.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
