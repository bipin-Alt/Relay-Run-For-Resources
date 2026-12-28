import fastify, { FastifyInstance } from "fastify";
import {LoginSchema, RegisterSchema} from '../../../src/schema/dbAuthSchema.js'
import {
  LoginType,
  LoginUser,
  RegisterType,
  RegisterUser,
} from "../../services/auth.services.js";
import { AppError } from "../../lib/errors.js";
import { startSession } from "../../lib/sessions.js";
import { hashRawSession } from "../../lib/tokens.js";

export default async function authRoutes(app: FastifyInstance) {
  app.post<{ Body: RegisterType }>(
    "/register",
    { schema: RegisterSchema },   // runs when the request approaches to  the route "/auth/register" 
    async (request, reply) => {
      const { email, password, name, confirmPassword } = request.body; //Destructuring credentials from request body

      const normalizedEmail = email.trim().toLowerCase(); // Normalized the email to the lowercase avoiding duplicate emails//

      if (confirmPassword !== password) {
        // check if the password and confirm password match
        throw new AppError("Passwords didn't match, enter again..", 400);
      }

      const result = await RegisterUser(app.prisma, {
        // Register the user if everything is fine
        normalizedEmail,
        password,
        name,
      });

      console.log("THE RESULT AFTER THE  REGISTRATION IS :", result);
      if (!result) {
        // if result is falsy or unsucessfull
        throw new AppError("Registration Failed, Please try again later", 500);
      }

      await startSession(app, request, reply, result.user.id);
      return reply.code(201).send(result);
    },
  );

  app.post<{ Body: LoginType }>(
    "/login",
    { schema: LoginSchema },
    async (request, reply) => {
      const { email, password } = request.body;
      const normalizedEmail = email.trim().toLowerCase();
      const result = await LoginUser(app.prisma, {
        normalizedEmail,
        password,
      });
      await startSession(app, request, reply, result.user.id);
      return reply.code(200).send(result);
    },
  );
  
  
  app.get("/me", {preHandler: app.requireAuth}, async(request)=>{
    return {user:request.user}
  });

  app.post("/logout", async(request,reply)=>{
    const rawToken = request.cookies.relay_session;
     if(rawToken){
      await app.prisma.session.deleteMany({
        where :{tokenHash: hashRawSession(rawToken)}
      });
     };
     reply.clearCookie("relay_session", {path :"/"});
     return reply.code(204).send();
  })
}
