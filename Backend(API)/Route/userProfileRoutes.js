const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = 'uploads/profiles';
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, req.params.id + '-' + Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });
const { getProfile, updateProfile } = require('../Controller/userProfileController');

router.get('/:id', getProfile);
router.put('/:id', upload.single('profileImage'), updateProfile);

module.exports = router;