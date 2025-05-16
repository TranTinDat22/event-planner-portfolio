import multer from "multer";
import path from "path";

// Define upload directories for different file types
const UPLOAD_DIRS = {
    avatars: "uploads/avatars",
    events: "uploads/events",
    others: "uploads/others",
};

// // Configure storage settings for multer to store locally
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         // Determine the upload folder based on the field name
//         let folder = UPLOAD_DIRS.others;

//         if (file.fieldname === "avatars") {
//             folder = UPLOAD_DIRS.avatars;
//         } else if (file.fieldname === "events") {
//             folder = UPLOAD_DIRS.events;
//         }

//         cb(null, folder);
//     },
//     filename: (req, file, cb) => {
//         // Generate a unique filename using the current timestamp
//         const uniqueName = `${Date.now()}-${file.originalname}`;
//         cb(null, uniqueName);
//     },
// });

// multer to store buffer images:
const storage = multer.memoryStorage();

// Configure multer middleware
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB file size limit
    fileFilter: (req, file, cb) => {
        // Allow only image files
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Invalid file type. Only image files are allowed."));
        }
    },
});

export default upload;
