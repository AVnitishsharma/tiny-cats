import axios from "axios"

export const recommendCatsTool = async (kidsFriendly: boolean, aparmentFriendly: boolean) => {
  const response = await axios.get("http://localhost:3000/api/aiRecommend/recommendByAI", { 
    params: { kidsFriendly, aparmentFriendly } 
  });

  return response.data;
}

export const getCatsTool = async () => {
  const response = await axios.get("http://localhost:3000/api/cat");

  return response.data;
}