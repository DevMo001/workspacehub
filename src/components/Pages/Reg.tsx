import {useForm} from "react-hook-form"
import { Link } from "react-router"


export const Reg = ()=>{
    const {register, handleSubmit} = useForm()
    
    const onSubmit =(data: object)=>{
        console.log(data);
    }
    return (
        <>
                <form className="centeredDivHalfed mt-auto h-dvh bg-stone-100 inset-shadow-2xs z-1 relative top-10" onSubmit={handleSubmit(onSubmit)}>
                <label className="text-xl">Full Name
                    <input className="inputLoginForm textColorMain  text-shadow-black" type="text" placeholder="Name .." required {...register("name")}/>
                </label>
                <label className="text-xl">Phone Number
                    <input className="inputLoginForm textColorMain  text-shadow-black" type="number" placeholder="Phone Number" required {...register("phone")}/>
                </label>
                <label className="text-xl">Password
                    <input type="password" className="inputLoginForm textColorMain" placeholder="Password" required {...register("password")}/>
                </label>
                <input type="submit" className="inputLoginSubmit textColorAlt" value="Register"/>
            </form>
            <p>Already Registered? <Link to={'/'}>Login Here</Link></p>
            </>
    )
}