const jwt = require('jsonwebtoken');
const Employee = require('../models/Employee');

exports.register = async (req, res) => {
  const { email, password } = req.body;
  const exists = await Employee.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });

  const employee = await Employee.create({ email, password });
  res.json({ message: 'Registered successfully' });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const employee = await Employee.findOne({ email });
  if (!employee || !(await employee.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: employee._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token });
};
