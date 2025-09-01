import { useAuthStore } from "@/services/auth"
import { Button } from "../ui/button";
import Tab from "../ui/tab";
import { useTabStore } from "@/store/tab-store";
import Inventory from "../ui/Inventory";
import Profile from "../ui/Profile";

const Dashboard = () => {
  const { logout, user } = useAuthStore();
  const { currentTab } = useTabStore();
  return (
    <div className="w-full h-screen flex flex-col gap-2 p-1 px-5">
      <div className="w-full border-b-[1px] border-zinc-500/25 flex justify-between items-center px-5 py-2">
        <div className="flex justify-between items-center gap-5">
          <Tab tabname="inventory" />
          <Tab tabname="profile" />
        </div>
        <div className="flex items-center gap-3">
          <div>
            <div className="text-xs font-medium text-white bg-gradient-to-br from-green-600 to-green-300 py-1 rounded-md text-center">{user?.role}</div>
            <div>{user?.fullname}</div>
          </div>
          <div>
            <Button onClick={() => logout()} className="cursor-pointer">Logout</Button>
          </div>
        </div>
      </div>
      <div className="w-full p-4">
        {
          currentTab == 'inventory' ? <Inventory /> : ''
        }
        {
          currentTab == 'profile' ? <Profile /> : ''
        }
      </div>
    </div>
  )
}

export default Dashboard