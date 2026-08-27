const { supabase } = require('../middlewares/auth');
const { generateAdvisory } = require('../services/gemini');
const { advisoryRequestSchema } = require('../validations');

// GET /api/advisories
const getAdvisories = async (req, res) => {
  const userId = req.user.id;

  try {
    const { data: advisories, error } = await supabase
      .from('advisories')
      .select('*, farms(name)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching advisories:', error);
      return res.status(500).json({ error: 'Failed to fetch advisories' });
    }

    res.json(advisories);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/advisories/:id
const getAdvisoryById = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  try {
    const { data, error } = await supabase
      .from('advisories')
      .select('*, farms(*)')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error) {
      console.error('Error fetching advisory:', error);
      return res.status(404).json({ error: 'Advisory not found' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /api/advisories/generate
const createAdvisory = async (req, res) => {
  const userId = req.user.id;

  try {
    // 1. Validate request body
    const validatedData = advisoryRequestSchema.parse(req.body);

    // 2. Fetch farm context
    const { data: farm, error: farmError } = await supabase
      .from('farms')
      .select('*')
      .eq('id', validatedData.farm_id)
      .eq('user_id', userId)
      .single();

    if (farmError || !farm) {
      return res.status(404).json({ error: 'Farm not found or you do not have permission' });
    }

    // 3. Call Gemini AI
    const aiResponse = await generateAdvisory(farm, validatedData);

    // 4. Save to Database
    const { data: newAdvisory, error: insertError } = await supabase
      .from('advisories')
      .insert([
        {
          user_id: userId,
          farm_id: farm.id,
          query_type: validatedData.query_type,
          input_data: validatedData,
          ai_response: aiResponse
        }
      ])
      .select()
      .single();

    if (insertError) {
      console.error('Error saving advisory:', insertError);
      return res.status(500).json({ error: 'Failed to save advisory to database' });
    }

    // 5. Return response
    res.status(201).json(newAdvisory);

  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Advisory generation error:', error);
    res.status(500).json({ error: 'Internal server error during advisory generation' });
  }
};

module.exports = { getAdvisories, getAdvisoryById, createAdvisory };
