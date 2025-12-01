import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name:  { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, unique: true, lowercase: true, index: true }
}, { timestamps: true });

userSchema.pre('findOneAndDelete', async function(next) {
  try {
    const filter = this.getFilter?.() || this.getQuery?.() || {};
    const user = await this.model.findOne(filter).select('_id');
    if (user) {
      await mongoose.model('Task').deleteMany({ userId: user._id });
    }
    next();
  } catch (err) {
    next(err);
  }
});

userSchema.pre('deleteOne', { document: true, query: false }, async function(next) {
  try {
    await mongoose.model('Task').deleteMany({ userId: this._id });
    next();
  } catch (err) {
    next(err);
  }
});

export const User = mongoose.model('User', userSchema);