// models/Test.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Test = sequelize.define('Test', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
});

export default Test;
