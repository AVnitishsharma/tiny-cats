import CatModel from "../models/cat.models.ts";

//create services
export const createCatServices = async (payloade: object) => {
  return await CatModel.create(payloade);
};

//getAll cats services
export const getAllCatsServices = async () => {
  return await CatModel.find();
}

//get single cat services
export const getSingleCatServices = async (id: string) => {
  return await CatModel.findById(id);
}

//search cat services
export const searchCatServices = async (query: string) => {
  return await CatModel.find({
    $or: [
      { name: { $regex: query, $options: "i" } },
      { breed: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
    ],
  });
}

//recmmed cats
export const recommendCatServices = async (
  kidsFriendly: boolean, 
  aparmentFriendly: boolean, 
  query: string) => {
    return await CatModel.find({
      $and: [
        { kidsFriendly: kidsFriendly },
        { aparmentFriendly: aparmentFriendly }
      ],
    });
}