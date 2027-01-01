import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { Role } from "../../generated/prisma/enums.js";
import { addToolResource, addToolResourceBodyType } from "../../services/addResource.services.js";
import { AppError } from "../../lib/errors.js";
import { addToolResourceSchema } from "../../schema/dbAdminSchema.js";

export default async function adminRoutes (app: FastifyInstance){
    app.addHook("preHandler", app.requireAuth);
    app.addHook("preHandler", app.authorize([Role.ADMIN]));
    
    app.post<{ Body: addToolResourceBodyType }>("/addResource",{schema:addToolResourceSchema}, async(request, reply)=>{
        const {name, description, quantity, status} = request.body;
        const improvisedName = name.toLowerCase();
       const object = await addToolResource(app.prisma,{improvisedName, description, quantity, status});
       
       console.log("THE Result after the Resource Addition is", object);

       if(!object){
        throw new AppError("Object registration failed..", 500);
       }

       return reply.code(201).send(object);
    })

}
