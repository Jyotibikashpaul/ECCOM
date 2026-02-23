import bcrypt from "bcrypt"
export let hashpassword=async(password)=>{
    try {
        let saltround=10
        let hashedpassword=bcrypt.hash(password,saltround)
        return hashedpassword
    } catch (error) {
        console.log(error);
        
    }
}
export let comparepassword=async(password,hashpass)=>{
    return bcrypt.compare(password,hashpass)
}