import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let folder = 'uploads/others'; // default folder

    if (file.fieldname === 'avatars') {
      folder = 'uploads/avatars';
    } else if (file.fieldname === 'events') {
      folder = 'uploads/events';
    }

    cb(null, folder);
  },
  filename: function (req, file, cb) { 
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only send image files are allowed'));
    }
  },
});

export default upload;
