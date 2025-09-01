import { ArrowRight, Menu } from "lucide-react"
import CustomButton from "../CustomButton"
import Logo from "../ui/Logo"
import MobileNav from "../ui/mobile-nav"
import { NavLink } from "react-router-dom"

const Navbar = () => {
    function onSellingClick() { }
    return (
        <div className="w-full flex justify-between items-center md:px-10 px-2 py-4 border-b-[1px] border-zinc-200">
            <div className="flex items-center gap-16">
                <div><Logo /></div>
                <div className="md:flex hidden items-center gap-5 ">
                    <div className="cursor-pointer">Features</div>
                    <div className="cursor-pointer">Pricing</div>
                    <div className="cursor-pointer">About</div>
                    <div className="cursor-pointer">Support</div>
                </div>
            </div>
            <div className="md:flex hidden items-center gap-3">
                <NavLink to={`/signup`}>
                    <CustomButton
                        icon={ArrowRight}
                        isPrimary
                        text="Start Buying"
                    />
                </NavLink>
                <CustomButton
                    icon={ArrowRight}
                    text="Start Selling"
                    onClick={onSellingClick}
                />
            </div>
            <div className="md:hidden block cursor-pointer">
                <MobileNav
                    trigger={<Menu size={28} />}
                />
            </div>
        </div>
    )
}

export default Navbar