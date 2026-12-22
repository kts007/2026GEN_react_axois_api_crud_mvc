import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com/users';

class UserModel {
  static createEntity(raw = {}) {
    return {
      id: raw.id ?? Date.now(),
      firstName: (raw.firstName || '').trim(),
      lastName: (raw.lastName || '').trim()
    };
  }

  static validate({ firstName, lastName }) {
    const errors = {};
    if (!firstName || !firstName.trim()) {
      errors.firstName = 'First Name is required.';
    }
    if (!lastName || !lastName.trim()) {
      errors.lastName = 'Last Name is required.';
    }
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  static async fetchAll(limit = 15) {
    const response = await axios.get(`${API_BASE_URL}?limit=${limit}`);
    const list = response.data?.users || [];
    return list.map((user) => UserModel.createEntity(user));
  }

  static async create(payload) {
    const response = await axios.post(`${API_BASE_URL}/add`, payload, {
      headers: { 'Content-Type': 'application/json' }
    });
    return UserModel.createEntity({
      ...response.data,
      firstName: payload.firstName,
      lastName: payload.lastName
    });
  }

  static async update(id, payload) {
    // api only has IDs 1..208; handle locally added records gracefully
    if (id <= 208) {
      await axios.put(`${API_BASE_URL}/${id}`, payload, {
        headers: { 'Content-Type': 'application/json' }
      });
    }
    return UserModel.createEntity({
      id,
      firstName: payload.firstName,
      lastName: payload.lastName
    });
  }

  static async remove(id) {
    if (id <= 208) {
      await axios.delete(`${API_BASE_URL}/${id}`);
    }
    return id;
  }
}

export default UserModel;
