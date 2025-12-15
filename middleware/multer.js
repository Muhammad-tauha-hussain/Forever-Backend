// middleware/multer.js
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import  { connectCloudinary } from '../config/cloudinary.js';

const storage = new CloudinaryStorage({
  cloudinary: connectCloudinary,
  params: {
    folder: 'uploads', 
    allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'mp4', 'mov', 'avi'],
    transformation: [{ width: 500, height: 500, crop: 'limit' }] // optional
  },
});

const upload = multer({ storage: storage });

export default upload;
