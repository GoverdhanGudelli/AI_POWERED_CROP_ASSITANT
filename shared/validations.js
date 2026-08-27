const { z } = require('zod');

const farmSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters long." }),
  location: z.string().min(1, { message: "Location is required." }),
  soil_type: z.enum(['Clay', 'Sandy', 'Loamy', 'Silt', 'Peat'], { message: "Invalid soil type." }),
  size_hectares: z.number().positive({ message: "Size must be a positive number." }),
});

const advisoryRequestSchema = z.object({
  farm_id: z.string().uuid({ message: "Invalid farm ID." }),
  query_type: z.enum(['Crop Selection', 'Disease Diagnosis', 'Yield Optimization'], { message: "Invalid target goal." }),
  season: z.enum(['Spring', 'Summer', 'Autumn', 'Winter', 'Monsoon'], { message: "Invalid season." }),
  climate: z.string().min(1, { message: "Climate is required." }),
  observations: z.string().min(10, { message: "Observations must be at least 10 characters." }).max(500, { message: "Observations cannot exceed 500 characters." }),
});

module.exports = { farmSchema, advisoryRequestSchema };
