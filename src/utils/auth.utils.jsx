export  function getTokenDuration(){
const storeTokenDuration = localStorage.getItem('expiration');
const expirationDate = new Date(storeTokenDuration);
const now = new Date();
const duration = expirationDate.getTime() - now.getTime();
return duration; 
}
export function getAuthToken(){
 const token = localStorage.getItem('token');
const TokenDuration =  getTokenDuration();
if(!token){
  return ;
}
if(TokenDuration < 0){
   return "EXPIRED";
}
 return token;
}
export function loaderToken(){
 return getAuthToken();
}
export function checkAuthLoader() {

  const token = getAuthToken();
  
  if (!token) {
    return redirect('/auth');
  }

}
