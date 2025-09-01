import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import Logo from "../ui/Logo"

const Footer = () => {
  return (
    <div className="w-full flex md:flex-row flex-col justify-between md:items-center  gap-4 bg-zinc-950 text-zinc-50 p-4 md:px-10 px-2 rounded-xl">
        <div className="flex flex-col gap-6">
            <div>
                <Logo />
                <div className="text-zinc-200">Your stocks management partner is here.</div>
            </div>
            <div className="font-medium">support@stocky.com</div>
        </div>
        <div className="flex flex-col gap-6">
            <div>+111 222 333 444 56</div>
            <div className="grid grid-cols-2 gap-2">
                <div className="p-2 border-[1px] flex justify-center items-center border-zinc-100/15 rounded-md">
                    <Instagram size={25} className="text-white" />
                </div>
                <div className="p-2 border-[1px] flex justify-center items-center border-zinc-100/15 rounded-md">
                    <Facebook size={25} className="text-white" />
                </div>
                <div className="p-2 border-[1px] flex justify-center items-center border-zinc-100/15 rounded-md">
                    <Twitter size={25} className="text-white" />
                </div>
                <div className="p-2 border-[1px] flex justify-center items-center border-zinc-100/15 rounded-md">
                    <Linkedin size={25} className="text-white" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer