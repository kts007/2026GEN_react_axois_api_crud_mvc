import { useState, useEffect, useCallback } from 'react';
import UserModel from '../models/UserModel';

const useUserController = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const records = await UserModel.fetchAll(15);
      setUsers(records);
    } catch (err) {
      console.error('Error fetching users:', err);
      setErrorMessage('Failed to load records from API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSaveUser = async (formData) => {
    const validation = UserModel.validate(formData);
    if (!validation.isValid) {
      setErrorMessage(
        validation.errors.firstName || validation.errors.lastName || 'Invalid input.'
      );
      return false;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      if (editingUser) {
        const updated = await UserModel.update(editingUser.id, formData);
        setUsers((prev) =>
          prev.map((item) => (item.id === editingUser.id ? updated : item))
        );
        setEditingUser(null);
      } else {
        const created = await UserModel.create(formData);
        // Assign sequential ID if mock API returns duplicate ID (e.g., 209)
        const nextId =
          users.length > 0 ? Math.max(...users.map((u) => Number(u.id) || 0)) + 1 : 1;
        const newRecord = {
          ...created,
          id: users.some((u) => u.id === created.id) ? nextId : nextId
        };
        setUsers((prev) => [...prev, newRecord]);
      }
      return true;
    } catch (err) {
      console.error('Error saving user:', err);
      setErrorMessage('Operation failed. Please try again.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (user) => {
    setErrorMessage('');
    setEditingUser(user);
  };

  const handleCancelEdit = () => {
    setErrorMessage('');
    setEditingUser(null);
  };

  const handleDeleteUser = async (id) => {
    setErrorMessage('');
    try {
      await UserModel.remove(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      if (editingUser && editingUser.id === id) {
        setEditingUser(null);
      }
    } catch (err) {
      console.error('Error deleting user:', err);
      setErrorMessage('Failed to delete record.');
    }
  };

  return {
    users,
    loading,
    submitting,
    editingUser,
    errorMessage,
    handleSaveUser,
    handleStartEdit,
    handleCancelEdit,
    handleDeleteUser
  };
};

export default useUserController;
