const users = require("../data/users.store");

const findAll = () => users;

const findById = (id) => users.find(u => u.id === id);

const create = (user) => {
  users.push(user);
  return user;
};

const update = (id, data) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;

  users[index] = { ...users[index], ...data };
  return users[index];
};

const remove = (id) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
