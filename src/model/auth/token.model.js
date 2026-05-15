import mongoose, { Schema, Model, Document } from 'mongoose';


const tokenSchema = new Schema({
  // The refresh token string itself.
  token: {
    type: String,
    required: true,
    unique: true, // Each refresh token must be unique
  },

  // A reference to the user this token belongs to. This links the two models.
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  // Optional: Information about the device used for this session.
  device: {
    type: String,
  },

  // The date this token was created.
  createdAt: {
    type: Date,
    default: Date.now,
    expires: '7d',
  },
});


tokenSchema.index({ user: 1 });

const Token = mongoose.model('Token', tokenSchema);

export default Token;

