import fp from "fastify-plugin"
import { FastifyRequest, FastifyReply } from "fastify";
import { AppError } from "../lib/errors.js";
import { hashRawSession } from "../lib/tokens.js";
import { Role } from "../generated/prisma/enums.js";
import { log } from "node:util";

declare module "fastify"{
    interface FastifyInstance {
        requireAuth : (request: FastifyRequest, reply: FastifyReply)=> Promise<void>;
        authorize :  (role:Array<Role>)=>(request: FastifyRequest, reply:FastifyReply) => Promise<void>
    }
    interface FastifyRequest {
        user? : {id:string, email:string, name:string | null , role: Role};
    }
}

export default fp(async(app)=>{
    app.decorate("requireAuth",async(request: FastifyRequest, reply: FastifyReply)=>{

        console.log("REQUEST FROM THE FRONTEND IN ME ROUTE:", request);
        const browserRawToken = request.cookies.relay_session;
        if(!browserRawToken){
            throw new AppError("Not Authenticated", 401);
        }
        const tokenHash = hashRawSession(browserRawToken);
        const session = await app.prisma.session.findUnique({
            where :{tokenHash},
            include:{
                user:{
                    select:{
                        id:true,
                        email:true,
                        name:true,
                        role:true
                    }
                }
            },
        });
    
        console.log("THE SESSION FROM THE MIDDLEWARE IS : ", session);

        if(!session || session.expiresAt < new Date()){
//If we use delete instead of deleteMany it would throw an error if the session is null but deleteMany deletes the zero rows without throwing error.
        //we can use another if(session) statement if we want to use delete that says skip deleting if there is nothing// 

         console.log("THE USER's SESSION ISN't HERE");
         await app.prisma.session.deleteMany({where:{tokenHash}});

         reply.clearCookie("relay_session", {path:"/"});
         throw new AppError("Session Expired", 401);
        }
     request.user = session.user;  // Why request.user is assigned to session.user ?  requireAuth  does the expensive work: it read the cookie, hashed it, queried the database, and found out who the user is. That answer lives in the local variable session, and local variables disappear when the function ends. The route handler can't see session You also can't return the user from requireAuth. Fastify ignores a hook's return value, so there's no way to hand it over that way.So you need a shared place both functions can reach. Fastify gives the same request object to every hook and handler for that one request, so you write the user onto it//

    })
    app.decorate("authorize", (role:Role[])=>{
        return async(request:FastifyRequest, reply:FastifyReply) =>{
            if(!request.user || !role.includes(request.user.role)){
             throw new AppError("Forbidden", 403);
            }
        }
    })
})