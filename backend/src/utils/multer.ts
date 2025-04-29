import multer from 'multer';
import path from 'path';
import fs from 'fs';


// Create absolute path to uploads directory
const uploadsDir = path.join(process.cwd(), 'uploads', 'avatars');

// Ensure upload directory exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir); // save in 'uploads/avatars' folder
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); // Get file extension
    cb(null, Date.now() + '-' + file.fieldname + ext);
  }
});

const upload = multer({
  storage,
  limits: {fileSize: 5 * 1024 * 1024},
  fileFilter: (req, file, cb) => {
    if(file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only send image files are allowed'));
    }
  }
});

export default upload;