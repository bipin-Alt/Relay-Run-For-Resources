import { PrismaClient } from "../generated/prisma/client.js";

export async function createSessionRecord (
    prisma : PrismaClient,
    input :{
        userId:string,
        tokenHash:string,
        sessionExpiresAt:Date,
    }
){
    return prisma.session.create({
        data:{
            userId:input.userId,
            tokenHash:input.tokenHash,
            expiresAt:input.sessionExpiresAt
        },
       select :{
        id:true,
        userId:true,
        expiresAt:true,
       },
    });
}