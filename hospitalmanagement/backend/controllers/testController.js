import Test from '../models/Test.js'; // Sequelize model
import BookedTest from '../models/BookedTest.js'; // Sequelize model

// GET /api/tests
export const getAllTests = async (req, res) => {
  try {
    const tests = await Test.findAll();
    res.status(200).json(tests);
  } catch (error) {
    console.error('Error fetching tests:', error);
    res.status(500).json({ message: 'Failed to fetch tests' });
  }
};

// POST /api/book-test
export const bookTest = async (req, res) => {
  try {
    const { userId, selectedTests } = req.body;

    if (!selectedTests || selectedTests.length === 0) {
      return res.status(400).json({ message: 'No tests selected' });
    }

    await Promise.all(
      selectedTests.map((test) =>
        BookedTest.create({
          userId,
          testId: test.id,
          price: test.price,
        })
      )
    );

    res.status(201).json({ message: 'Tests booked successfully!' });
  } catch (error) {
    console.error('Error booking tests:', error);
    res.status(500).json({ message: 'Failed to book tests' });
  }
};
