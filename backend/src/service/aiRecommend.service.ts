import { recommendCatServices } from "./cat.service.ts"
import { generateAiResponse } from "./gemini.service.ts";

export const aiRecommendService = async (kidsFriendly: boolean, aparmentFriendly: boolean) => {
  const matchCatsFromDB = await recommendCatServices(kidsFriendly, aparmentFriendly, "");

  const prompt = `
    You are an expert cat breed specialist with deep knowledge of cat temperament, behavior, health, grooming, and suitability for different lifestyles.

    Available data:
    - Kid-friendly score: ${kidsFriendly}
    - Apartment-friendly score: ${aparmentFriendly}

    Your task is to recommend and compare the best cat breeds based on these criteria.

    Requirements:
    1. Analyze the provided scores carefully.
    2. Identify the top 5 most suitable cat breeds.
    3. Rank them from best to worst match.
    4. For each breed provide:
       - Breed name
       - Match score (0-100)
       - Kid-friendliness explanation
       - Apartment suitability explanation
       - Key personality traits
       - Pros
       - Cons
    5. Explain why the #1 breed is the best overall recommendation.
    6. If multiple breeds have similar scores, mention the trade-offs.
    7. Return the response as valid JSON.

  `;

  const apiResonse = await generateAiResponse(prompt);

  return matchCatsFromDB;

}