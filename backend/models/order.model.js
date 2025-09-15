const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderSchema = new Schema({
  // userId is the foreign key from our MySQL 'users' table.
  // We store it as a simple number.
  userId: {
    type: Number,
    required: true
  },
  // productIds is an array of ObjectId's, referencing documents in the 'Product' collection.
  productIds: [{
    type: Schema.Types.ObjectId,
    ref: 'Product', // This 'ref' tells Mongoose which model to use during population.
    required: true
  }],
  // The total cost of the order.
  totalAmount: {
    type: Number,
    required: true
  }
}, {
  // The timestamps option automatically adds createdAt and updatedAt fields.
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);