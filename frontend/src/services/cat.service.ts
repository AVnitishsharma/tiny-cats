import API from "../api/axios";

export interface Cat {
    _id?: string;
    name: string;
    breed: string;
    description: string;
    kidsFriendly: boolean;
    apartmentFriendly: boolean;
    image: string;
    lifeSpan: number;
    energyLevel: number;
    color: string;
    createdAt?: string;
    updatedAt?: string;
}

export const getAllCats = async () => {
    const response = await API.get("/cat");
    return response.data;
};

export const getSingleCat = async (id: string) => {
    const response = await API.get(`/cat/${id}`);
    return response.data;
};

export const createCat = async (catData: Cat) => {
    const response = await API.post("/cat/create", catData);
    return response.data;
};

export const searchCats = async (query: string) => {
    const response = await API.get(`/cat/search?q=${query}`);
    return response.data;
};

export const recommendCats = async (kidsFriendly: boolean, apartmentFriendly: boolean) => {
    const response = await API.post("/cat/recommend", { kidsFriendly, apartmentFriendly });
    return response.data;
};
