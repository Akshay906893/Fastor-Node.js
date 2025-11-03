const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const {
  submitEnquiry,
  getPublicEnquiries,
  getPrivateEnquiries,
  claimEnquiry,
} = require('../controllers/enquiry.controller');

router.post('/submit', submitEnquiry); // public
router.get('/public', auth, getPublicEnquiries);
router.get('/private', auth, getPrivateEnquiries);
router.post('/claim/:id', auth, claimEnquiry);

module.exports = router;
