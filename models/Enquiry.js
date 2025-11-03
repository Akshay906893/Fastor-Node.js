const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String,
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', default: null },
});

module.exports = mongoose.model('Enquiry', enquirySchema);
