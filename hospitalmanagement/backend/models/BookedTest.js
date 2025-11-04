import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';


const BookedTest = sequelize.define('BookedTest', {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  testId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

export default BookedTest;
