import BookedTest from '../models/BookedTest.js';

export const bookTests = async (req, res) => {
  const { userId, selectedTests } = req.body;

  try {
    if (!selectedTests || selectedTests.length === 0) {
      return res.status(400).json({ message: 'No tests selected' });
    }

    const savedTests = await Promise.all(
      selectedTests.map((test) =>
        BookedTest.create({
          userId,
          testId: test.id,
          price: test.price,
        })
      )
    );

    res.status(200).json({ message: 'Tests booked successfully!', savedTests });
  } catch (error) {
    console.error('Booking Error:', error);
    res.status(500).json({ message: 'Booking failed', error });
  }
};
