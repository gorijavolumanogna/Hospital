import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Doctor = sequelize.define('Doctor', {
  name: DataTypes.STRING,
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: 'unique_email_constraint',
  },
  password: DataTypes.STRING,
  specialization: DataTypes.STRING,
});

export default Doctor;
