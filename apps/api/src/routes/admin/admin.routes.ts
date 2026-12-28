import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { Role } from "../../generated/prisma/enums.js";
import { addToolResource } from "../../services/addResource.services.js";
import { AppError } from "../../lib/errors.js";
import { addToolResourceSchema } from "../../schema/dbAdminSchema.js";

export default async function adminRoutes (app: FastifyInstance){
    app.addHook("preHandler", app.requireAuth);
    app.addHook("preHandler", app.authorize([Role.ADMIN]));
    
    app.post("/addResource",{schema:addToolResourceSchema}, async(request:FastifyRequest, reply:FastifyReply)=>{
       const object = await addToolResource(app.prisma, {name:"Laptop", description:"Intel Core i7, lenevo ideapad slim 3i", quantity:2});
       
       console.log("THE Result after the Resource Addition is", object);

       if(!object){
        throw new AppError("Object registration failed..", 500);
       }

       return reply.code(201).send(object);
    })

}
