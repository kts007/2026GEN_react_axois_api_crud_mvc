import React, { useState, useEffect } from 'react';

const UserForm = ({ onSubmit, submitting, editingUser, onCancelEdit }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  useEffect(() => {
    if (editingUser) {
      setFirstName(editingUser.firstName);
      setLastName(editingUser.lastName);
    } else {
      setFirstName('');
      setLastName('');
    }
  }, [editingUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit({ firstName, lastName });
    if (success && !editingUser) {
      setFirstName('');
      setLastName('');
    }
  };

  return (
    <form className="crud-form" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        className="crud-input"
        placeholder="First Name"
        aria-label="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        disabled={submitting}
      />
      <input
        type="text"
        className="crud-input"
        placeholder="Last Name"
        aria-label="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        disabled={submitting}
      />
      <button type="submit" className="btn btn-add" disabled={submitting}>
        {submitting ? 'Saving...' : editingUser ? 'Update' : 'Add'}
      </button>
      {editingUser && (
        <button
          type="button"
          className="btn btn-cancel"
          onClick={onCancelEdit}
          disabled={submitting}
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default UserForm;
