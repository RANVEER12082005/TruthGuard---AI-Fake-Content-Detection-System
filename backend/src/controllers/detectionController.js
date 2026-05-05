const axios = require('axios');

const detectContent = async (req, res) => {
  const { text, type } = req.body;

  if (!text || !type) {
    return res.status(400).json({ message: 'Text and type are required' });
  }

  try {
    const response = await axios.post('http://localhost:8000/detect', {
      text,
      type,
    });
    return res.json(response.data);
  } catch (error) {
    console.log('ML API Error:', error.message);
    return res.status(500).json({
      message: 'ML API error. Make sure Flask server is running on port 8000',
      error: error.message,
    });
  }
};

module.exports = { detectContent };