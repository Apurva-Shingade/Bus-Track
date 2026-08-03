const axios = require('axios');

// @desc    Predict delay using local Gemma model (via Ollama)
// @route   POST /api/ai/predict-delay
// @access  Public/Private
const predictDelay = async (req, res) => {
  const { currentLocation, destination, trafficConditions } = req.body;

  if (!currentLocation || !destination) {
    return res.status(400).json({ success: false, message: 'Please provide current location and destination' });
  }

  const prompt = `You are an AI transit assistant. A bus is currently at ${currentLocation} heading to ${destination}. The traffic conditions are: ${trafficConditions || 'Normal'}. Estimate the delay and suggest any route optimizations. Keep your response short and concise (max 3 sentences).`;

  try {
    // Assuming Gemma is hosted locally via Ollama default port 11434
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'gemma',
      prompt: prompt,
      stream: false
    });

    res.status(200).json({ success: true, data: response.data.response });
  } catch (error) {
    console.error('Error connecting to local AI model:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to communicate with local Gemma model. Ensure it is running on localhost:11434.',
      error: error.message 
    });
  }
};

// @desc    General smart insights for Admin
// @route   POST /api/ai/smart-insight
// @access  Public/Private
const getSmartInsight = async (req, res) => {
  const { context } = req.body;

  try {
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'gemma',
      prompt: `Based on the following transit data: "${context}". Provide a brief actionable insight for the transport administrator to improve efficiency.`,
      stream: false
    });

    res.status(200).json({ success: true, data: response.data.response });
  } catch (error) {
    console.error('Error connecting to local AI model:', error.message);
    res.status(500).json({ success: false, message: 'AI model offline' });
  }
};

module.exports = { predictDelay, getSmartInsight };
