import { Request, Response } from "express";
import { createBookingSchema, updateBookingSchema, patchBookingSchema } from "../dtos/booking.dto";
import * as bookingService from "../services/booking.service";

export const getAll = async (req: Request, res: Response) =>{
    try{
const search = typeof req.query.date === "string" ? req.query.date : undefined;
const bookings = await bookingService.getAllBookings
res.json(bookings)
    } catch(error){
        res.status(500).json({message : "Erreur server", error});
    };
};

export const getById = async (req : Request, res : Response) => {
    try {
        const booking = await bookingService.getBookingById  (String (req.params.id))
        if(!booking){
            return res.status(400).json({message : "booking not found"})
        };
        res.json(booking);
    } catch (error) {
        res.status(500).json({message : "Erreur server", error});
    };
};

export const create = async (req : Request, res : Response) =>{
    try{
        const parsed = updateBookingSchema.safeParse(req.body);
        if(!parsed.success){
            return res.status(400).json({message : "Données invalides", errors : parsed.error.issues});
        };
    } catch (error) {
        res.status(500).json({message : "Erreur server", error});
    };
};

export const update = async (req : Request, res : Response) => {
    try {
        const parsed = updateBookingSchema.safeParse(req.body);
        if(!parsed.success){
            return res.status(400).json({message : "Données invalides", errors : parsed.error.issues});
        }
         const booking = await bookingService.updateBooking(Number(req.params.id), req.userId!, parsed.data);
        if(!booking){
            return res.status(404).json({message : "Booking not found"});
        }  
        res.json(booking)   
    } catch (error) {
       res.status(500).json({message : "Erreur server", error}); 
    };
};

export const patch = async (req : Request, res : Response) => {
    try {
        const parsed = patchBookingSchema.safeParse(req.body);
        if(!parsed.success){
            return res.status(400).json({message : "Données invalides", errors : parsed.error.issues});
        };
        if(Object.keys(parsed.data).length === 0){
            return res.status(400).json({
                message : "Aucun champs à modifier"
            });
        };
        const booking = await bookingService.patchBooking(Number(req.params.id), req.userId!, parsed.data)
    } catch (error) {
        res.status(500).json({message : "Erreur server", error}); 
    };
};

export const remove = async (req : Request, res : Response) =>{
    try {
        const result = await bookingService.deleteBooking(Number(req.params.id),req.userId!);
          if(!result){
           return res.status(404).json({message : "Booking not found"}); 
        }
        res.status(204).send()
    } catch (error) {
        res.status(500).json({message : "Erreur server", error});

    }
}