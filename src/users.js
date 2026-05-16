const users = [
  { id: 1, name: 'Alice', role: 'Admin' },
  { id: 2, name: 'Bob', role: 'Editor' },
];

// BUG: returns undefined when user not found — caller crashes on .name
function getUserById(id) {
  return users.find(u => u.id === id);
}

function formatUserGreeting(id) {
  const user = getUserById(id);
  if (!user) {
    return 'Welcome, Guest!';
  }
  return 'Welcome, ' + user.name + '!'; // TypeError if user is undefined
}

module.exports = { getUserById, formatUserGreeting };