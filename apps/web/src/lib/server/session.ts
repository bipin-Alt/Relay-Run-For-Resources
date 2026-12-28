import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type currentUser = {
    id: string,
    name: string | null,
    email: string,
    role: "USER" | "ADMIN"
}

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const session = cookieStore.get("relay_session");
    if (!session) return null;

    try {
        const response = await fetch(`${process.env.API_URL}/auth/me`, {
            headers: { cookie: `relay_session=${session.value}` },
            cache: 'no-store'
        });
        if (!response.ok) {
            return null;
        }
        const data = await response.json();
        return data.user;
    } catch {
        return null;
    }
}


export async function verifySession (){
   const user = await getCurrentUser();
 if(!user){
    redirect("/login");
 }
 console.log("THE USER ROLE FROM data.ts FILE IS :", user.role);
 return user;
}

export async function verifyAdmin (){
    const user = await verifySession();
    if(user.role !== "ADMIN"){
        redirect("/me/dashboard");
    }
    return user;
}
