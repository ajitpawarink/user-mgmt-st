const { v4: uuid } = require("uuid");
const userRepo = require("../repositories/user.repository");
const { emitEvent } = require("../websocket/socket");

const createUser = (data) => {
  const existing = userRepo.findAll()
    .find(u => u.email === data.email);

  if (existing) {
    throw { status: 400, message: "Email already exists" };
  }

  const user = {
    id: uuid(),
    ...data,
    createdAt: new Date().toISOString()
  };

  userRepo.create(user);

  // WebSocket event
  emitEvent("user.created", user);

  return user;

};

const getUsers = () => userRepo.findAll();

const getUserById = (id) => {
  const user = userRepo.findById(id);
  if (!user) throw { status: 404, message: "User not found" };
  return user;
};

const updateUser = (id, data) => {
  const updated = userRepo.update(id, data);
  if (!updated) throw { status: 404, message: "User not found" };
  return updated;
};

const deleteUser = (id) => {
  const deleted = userRepo.remove(id);
  if (!deleted) throw { status: 404, message: "User not found" };
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};
