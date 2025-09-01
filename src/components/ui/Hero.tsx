import { CircleArrowRight } from "lucide-react"
import CustomButton from "../CustomButton"

const Hero = () => {
    return (
        <div className="w-full flex flex-col gap-4 md:px-10 py-5">
            <div className="flex flex-col gap-2 md:text-[7.5rem] text-[3.5rem] leading-none font-semibold tracking-tighter">
                <div>Smart Inventory Management</div>
                <div>for Warehouses and Businesses.</div>
            </div>
            <div className="md:text-xl text-zinc-700">Easily check in, check out, and track your inventory in one simple dashboard — stay organized and in control.</div>
            <div className="md:w-1/2 w-full flex items-center gap-3">
                <CustomButton
                    icon={CircleArrowRight}
                    text="Join Platform"
                />
                <CustomButton
                    icon={CircleArrowRight}
                    text="Explore Features"
                    isPrimary
                />
            </div>
        </div>
    )
}

export default Hero