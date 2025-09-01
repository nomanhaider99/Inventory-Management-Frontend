import { useTabStore } from "@/store/tab-store"

const Tab = (
    {
        tabname
    }: {
        tabname: string
    }
) => {
    const { changeCurrentTab, currentTab } = useTabStore();
    console.log('tab: ', currentTab);
  return (
    <div
        className="px-4 py-1 cursor-pointer font-medium rounded-md border-[1px] border-zinc-900/25 bg-zinc-100 capitalize"
        onClick={() => changeCurrentTab(tabname)}
    >{tabname}</div>
  )
}

export default Tab