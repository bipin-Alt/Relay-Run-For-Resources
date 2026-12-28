import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { GenerateSession, hashRawSession } from "./tokens.js";
import { createSessionRecord } from "../services/session.services.js";

const MAX_SESSION_AGE = 60 * 60 * 24 * 7;

export async function startSession (
    app:FastifyInstance,
    request:FastifyRequest,
    reply:FastifyReply,
    userId:string,

){
    //Revoke the session this browser already has if any//
 const oldRawSession = request.cookies.relay_session;
 // if it contains then delete the old one from database and then create a new that would be send to browser and saved to database//
 if(oldRawSession){
    await app.prisma.session.deleteMany({
        where :{tokenHash : hashRawSession(oldRawSession)}
    });
 };

 const rawToken = GenerateSession();
 const tokenHash = hashRawSession(rawToken);
 const sessionExpiresAt = new Date(Date.now() + MAX_SESSION_AGE * 1000);

 await createSessionRecord(app.prisma, {userId, tokenHash, sessionExpiresAt});

 reply.setCookie("relay_session", rawToken, {
    httpOnly : true,
    sameSite:"lax",
    path :"/",
    maxAge : MAX_SESSION_AGE
 });
};
