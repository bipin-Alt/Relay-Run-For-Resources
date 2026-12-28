import { FastifyInstance } from "fastify";
import { Role } from "../../generated/prisma/enums.js";


export default async function userRoutes(app: FastifyInstance){
    app.addHook("preHandler", app.requireAuth);
    app.addHook("preHandler", app.authorize([Role.USER]));
};


