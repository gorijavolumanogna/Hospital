import User from './User.js';
import Doctor from './Doctor.js';
import Admin from './Admin.js';
import Appointment from './Appointment.js';
import Test from './Test.js';
import TestBooking from './BookedTest.js'; // BookedTest == TestBooking

// Appointments
User.hasMany(Appointment, { foreignKey: 'userId' });
Appointment.belongsTo(User, { foreignKey: 'userId', as: 'User' });

Doctor.hasMany(Appointment, { foreignKey: 'doctorId' });
Appointment.belongsTo(Doctor, { foreignKey: 'doctorId', as: 'Doctor' });

// Test Bookings
User.hasMany(TestBooking, { foreignKey: 'userId' });
TestBooking.belongsTo(User, { foreignKey: 'userId' });

Test.hasMany(TestBooking, { foreignKey: 'testId' });
TestBooking.belongsTo(Test, { foreignKey: 'testId' });

export { User, Doctor, Admin, Appointment, Test, TestBooking };

// ⚠️ Use this only in dev environment
// await sequelize.sync({ force: true });
