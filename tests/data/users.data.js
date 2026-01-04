module.exports = {
  validUser: {
    name: "Ajit Pawar",
    email: "ajit@test.com",
    age: 32,
    password: "Abcd1234!"   // valid password
  },

  invalidUsers: [
    { name: "", email: "a@b.com", age: 20, password: "Abcd1234!" },           // empty name
    { name: "Ajit", email: "invalid-email", age: 20, password: "Abcd1234!" }, // invalid email
    { name: "Ajit", email: "a@b.com", age: -1, password: "Abcd1234!" },       // invalid age
    { name: "Ajit", email: "a@b.com", age: 20, password: "short" },           // invalid password (too short)
    { name: "Ajit", email: "a@b.com", age: 20, password: "alllowercase1!" },  // missing uppercase
    { name: "Ajit", email: "a@b.com", age: 20, password: "ALLUPPERCASE1!" },  // missing lowercase
    { name: "Ajit", email: "a@b.com", age: 20, password: "NoNumber!" },       // missing number
    { name: "Ajit", email: "a@b.com", age: 20, password: "NoSpecial123" }     // missing special character
  ],

  updatePayloads: [
    { name: "Updated Name" },
    { age: 40 },
    { email: "updated@test.com" },
    { password: "NewPass123!" }  // valid password update
  ],

  invalidUpdatePayloads: [
    { password: "short" },             // too short
    { password: "alllowercase1!" },    // missing uppercase
    { password: "ALLUPPERCASE1!" },    // missing lowercase
    { password: "NoNumber!" },         // missing number
    { password: "NoSpecial123" }       // missing special character
  ]
};
