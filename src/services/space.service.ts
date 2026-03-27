import db from "../lib/db";

export const getAllSpaces =  async () =>{
    return db.space.findMany({
        where: {isAvailable : true},
        orderBy : {id:"asc"}
    });
};

export const getSpaceById = async (id: number) =>{
    return db.space.findUnique({where : id})
}