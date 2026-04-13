const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Employee = require('../models/Employee');
const { requireAuth, getUserFromRequest } = require('../middleware/auth');

function formatDoc(doc) {
  if (!doc) return null;
  return {
    id: doc._id.toString(),
    ...doc.toObject()
  };
}

function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
}

module.exports = {
  me: async (args, req) => {
    const userData = getUserFromRequest(req);
    if (!userData) return null;
    const user = await User.findById(userData.id);
    return formatDoc(user);
  },

  signup: async ({ input }) => {
    const existingUser = await User.findOne({ email: input.email.toLowerCase() });
    if (existingUser) throw new Error('User already exists with this email');

    const hashedPassword = await bcrypt.hash(input.password, 10);
    const user = await User.create({
      username: input.username,
      email: input.email.toLowerCase(),
      password: hashedPassword
    });

    return {
      token: signToken(user),
      user: formatDoc(user)
    };
  },

  login: async ({ input }) => {
    const user = await User.findOne({ email: input.email.toLowerCase() });
    if (!user) throw new Error('Invalid email or password');

    const isMatch = await bcrypt.compare(input.password, user.password);
    if (!isMatch) throw new Error('Invalid email or password');

    return {
      token: signToken(user),
      user: formatDoc(user)
    };
  },

  employees: async ({ department, position }, req) => {
    requireAuth(req);

    const query = {};
    if (department) query.department = { $regex: department, $options: 'i' };
    if (position) query.position = { $regex: position, $options: 'i' };

    const employees = await Employee.find(query).sort({ createdAt: -1 });
    return employees.map(formatDoc);
  },

  employee: async ({ id }, req) => {
    requireAuth(req);
    const employee = await Employee.findById(id);
    return formatDoc(employee);
  },

  addEmployee: async ({ input }, req) => {
    const user = requireAuth(req);
    const employee = await Employee.create({
      ...input,
      email: input.email.toLowerCase(),
      createdBy: user.id
    });
    return formatDoc(employee);
  },

  updateEmployee: async ({ id, input }, req) => {
    requireAuth(req);

    if (input.email) input.email = input.email.toLowerCase();

    const employee = await Employee.findByIdAndUpdate(id, input, {
      new: true,
      runValidators: true
    });

    if (!employee) throw new Error('Employee not found');
    return formatDoc(employee);
  },

  deleteEmployee: async ({ id }, req) => {
    requireAuth(req);
    const employee = await Employee.findByIdAndDelete(id);
    if (!employee) throw new Error('Employee not found');
    return 'Employee deleted successfully';
  }
};
