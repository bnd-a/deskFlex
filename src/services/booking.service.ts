import db from "../lib/db"
import type { CreateBookingDto, UpdateBookingDto, PatchBookingDto} from "../dtos/booking.dto";

export const getAllBookings = async (userId : string) =>{
    return db.booking.findMany({
        where: { userId },
        orderBy:{ date:"desc" },
        include: { space : true }
    });
};

export const getBookingById = async (userId : string) =>{
    const booking = await db.booking.findUnique({
        where: { userId },
        include: { space : true }
    });
     if(!booking || booking.userId !== userId) return null;
    return booking
};

export const createBooking = async (userId: string, d : CreateBookingDto) => {
    return db.booking.create({
        data : {
            date : new Date(),
            space : d.spaceId,
            userId
        }
    });
};

export const updateBooking = async (id: number, userId : string, d : UpdateBookingDto) => {
    const existing = await db.booking.findUnique({where : {id}});
    if(!existing || existing.userId !== userId) return null;

    return db.booking.update({
        where : {id},
        data : {
            date : new Date(),
            space : d.spaceId
            }
    });
};

export const patchBooking = async (id: number, userId: string, data : PatchBookingDto) => {
    const existing = await db.booking.findUnique({where : {id}});
    if(!existing || existing.userId !== userId) return null;

    return db.booking.update({
        where : {id},
        data
    })
};

export const deleteBooking = async (id: number, userId : string) => {
    const existing = await db.booking.findUnique({where : {id}});
    if(!existing || existing.userId !== userId) return null;
    
    await db.booking.delete({where : {id}});
    return true;
}
