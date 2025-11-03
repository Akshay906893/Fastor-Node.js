const Enquiry = require('../models/Enquiry');

exports.submitEnquiry = async (req, res) => {
  const { name, email, course } = req.body;
  const enquiry = await Enquiry.create({ name, email, course });
  res.json({ message: 'Enquiry submitted', enquiry });
};

exports.getPublicEnquiries = async (req, res) => {
  const enquiries = await Enquiry.find({ claimedBy: null });
  res.json(enquiries);
};

exports.getPrivateEnquiries = async (req, res) => {
  const enquiries = await Enquiry.find({ claimedBy: req.employee._id });
  res.json(enquiries);
};

exports.claimEnquiry = async (req, res) => {
  const { id } = req.params;
  const enquiry = await Enquiry.findOne({ _id: id, claimedBy: null });
  if (!enquiry) return res.status(404).json({ message: 'Enquiry not found or already claimed' });

  enquiry.claimedBy = req.employee._id;
  await enquiry.save();
  res.json({ message: 'Enquiry claimed', enquiry });
};
