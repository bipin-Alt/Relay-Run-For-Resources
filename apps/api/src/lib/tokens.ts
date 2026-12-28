
import crypto from  "node:crypto";

export function GenerateSession():string {
 return crypto.randomBytes(32).toString("hex");
}

export function hashRawSession(rawSession:string) : string{
 return crypto.createHash("sha256").update(rawSession).digest("hex");
}
