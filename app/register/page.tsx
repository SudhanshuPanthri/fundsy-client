import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoveRight } from "lucide-react";
import Link from "next/link";

const Register = () => {
    return (
        <div className="flex h-[92dvh]">
            <div className="h-full w-[40%] flex items-start justify-center flex-col gap-4 px-6">
                <h1 className="text-4xl font-bold mb-20 uppercase tracking-wide">Register</h1>
                <Input placeholder="Enter Username" type="string" className="py-6 focus:outline-none" />
                <Input placeholder="Enter Email" type="email" className="py-6 focus:outline-none" />
                <Input placeholder="Enter Password" type="password" className="py-6" />
                <Button className="w-full cursor-pointer group"><MoveRight className="transform transition-transform duration-300 group-hover:translate-x-2" /></Button>
                <h3 className="mt-10">Already have an account ?<Link href="/login" className="ml-4 hover:text-[#41A67E]">Click here</Link></h3>
            </div>
            <div className="h-full w-[60%] flex items-center justify-center">
                <img src="/Register.gif" alt="Login GIF" className="w-[600px]" />
            </div>
        </div>
    )
}

export default Register;