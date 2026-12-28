
export function getDefaultDashboard(role:string){
 let path = "/me/dashboard";
    if(role === "ADMIN"){
        path = "/admin/dashboard";
    }
    if(role === "USER"){
        path = "/me/dashboard";
    };
  return path;

}