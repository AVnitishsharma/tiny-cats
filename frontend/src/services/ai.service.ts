import API from "../api/axios";

export const askAI = async (prompt: string) => {
    const response = await API.post("/ai/ask", { prompt });
    return response.data;
};

export const getAIRecommendation = async (preferences: any) => {
    const response = await API.post("/aiRecommend/recommendByAI", preferences);
    return response.data;
};
