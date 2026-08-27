const { supabase } = require('../middlewares/auth');
const { farmSchema } = require('../validations');

// GET /api/farms
const getFarms = async (req, res) => {
  const userId = req.user.id;

  try {
    const { data: farms, error } = await supabase
      .from('farms')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching farms:', error);
      return res.status(500).json({ error: 'Failed to fetch farms' });
    }

    res.json(farms);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /api/farms
const createFarm = async (req, res) => {
  const userId = req.user.id;

  try {
    // Validate request body
    const validatedData = farmSchema.parse(req.body);

    const { data, error } = await supabase
      .from('farms')
      .insert([
        { ...validatedData, user_id: userId }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error creating farm:', error);
      return res.status(500).json({ error: 'Failed to create farm' });
    }

    res.status(201).json(data);
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getFarms, createFarm };
