const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = "You are an expert Agronomist and Agricultural Scientist. Your goal is to provide precise, actionable, and scientifically accurate advice to farmers. Consider soil types, regional climates, and sustainable practices. Format all responses strictly according to the provided JSON schema. Do not include markdown formatting outside of the JSON structure.";

const responseSchema = {
  "type": "object",
  "properties": {
    "diagnosis_or_recommendation": { "type": "string" },
    "confidence_score": { "type": "number", "description": "0-100" },
    "action_steps": {
      "type": "array",
      "items": { "type": "string" }
    },
    "preventative_measures": {
      "type": "array",
      "items": { "type": "string" }
    },
    "estimated_cost_impact": { "type": "string", "enum": ["Low", "Medium", "High"] }
  },
  "required": ["diagnosis_or_recommendation", "confidence_score", "action_steps", "preventative_measures", "estimated_cost_impact"]
};

const generateAdvisory = async (farmContext, queryData) => {
  const promptText = `
Farm Context:
- Name: ${farmContext.name}
- Location: ${farmContext.location}
- Soil Type: ${farmContext.soil_type}
- Size (Hectares): ${farmContext.size_hectares}

User Query:
- Goal: ${queryData.query_type}
- Season: ${queryData.season}
- Climate/Region: ${queryData.climate}
- Observations/Symptoms: ${queryData.observations}

Please provide advice based on the above information.
`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            { role: 'user', parts: [{ text: promptText }] }
        ],
        config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: "application/json",
            responseSchema: responseSchema,
            temperature: 0.2
        }
    });
    
    // The response text is guaranteed to be a JSON string based on the schema
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate AI advisory.");
  }
};

module.exports = { generateAdvisory };
