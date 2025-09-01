import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import Logo from "./Logo"
import CustomButton from "../CustomButton"
import { ArrowRight } from "lucide-react"
import type React from "react"
import { NavLink } from "react-router-dom"


const MobileNav = (
    {
        trigger
    }: {
        trigger: React.ReactElement
    }
) => {
    return (
        <Sheet>
            <SheetTrigger>{trigger}</SheetTrigger>
            <SheetContent className="px-4">
                <SheetHeader>
                    <SheetTitle><Logo /></SheetTitle>
                    <SheetDescription>
                        Your inventory management partner is here..
                    </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <div className="cursor-pointer">Features</div>
                        <div className="cursor-pointer">Pricing</div>
                        <div className="cursor-pointer">About</div>
                        <div className="cursor-pointer">Support</div>
                    </div>
                    <div className="flex flex-col gap-3">
                        <NavLink to={'/signup'}>
                            <CustomButton
                                icon={ArrowRight}
                                isPrimary
                                text="Sign Up"
                            />
                        </NavLink>
                        <CustomButton
                            icon={ArrowRight}
                            text="Start Selling"
                        />
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}

export default MobileNav