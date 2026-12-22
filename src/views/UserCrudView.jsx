import React from 'react';
import UserForm from './components/UserForm';
import UserTable from './components/UserTable';

const UserCrudView = ({
  users,
  loading,
  submitting,
  editingUser,
  errorMessage,
  handleSaveUser,
  handleStartEdit,
  handleCancelEdit,
  handleDeleteUser
}) => {
  return (
    <div className="page-wrapper">
      <div className="crud-card">
        <header className="crud-header">
          <h1 className="crud-title">Axios CRUD API</h1>
          <div className="crud-subtitle-row">
            <span className="crud-subtitle">Happy Api</span>
            {/* <span className="mvc-pill">MVC Architecture</span> */}
          </div>
        </header>

        <hr className="header-divider" />

        <UserForm
          onSubmit={handleSaveUser}
          submitting={submitting}
          editingUser={editingUser}
          onCancelEdit={handleCancelEdit}
        />

        {errorMessage && (
          <div className="validation-alert" role="alert">
            {errorMessage}
          </div>
        )}

        {loading ? (
          <p className="loading-text">Loading records...</p>
        ) : (
          <UserTable
            users={users}
            editingUser={editingUser}
            onEdit={handleStartEdit}
            onDelete={handleDeleteUser}
          />
        )}
      </div>
    </div>
  );
};

export default UserCrudView;
