import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  specialty: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    default: 'default-doctor.jpg'
  },
  price: {
    type: String,
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  available: {
    type: Boolean,
    default: true
  }
});

const Doctor = mongoose.model('Doctor', doctorSchema);

export default Doctor;