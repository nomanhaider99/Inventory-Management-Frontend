import type { IconType } from 'react-icons'

const CustomButton = (
    {
        text,
        icon: Icon,
        isPrimary,
        onClick
    }: {
        text: string,
        icon: IconType,
        isPrimary?: boolean,
        onClick?: () => void
    }
) => {
  return (
    <div 
        className={`cursor-pointer flex justify-center gap-3 items-center text-center px-4 py-2 rounded-full ${isPrimary ? 'bg-zinc-950 text-zinc-50' : 'bg-zinc-50 text-zinc-950 border-[1px] border-zinc-900/25'} font-medium`}
        onClick={onClick}
    >
        <div><Icon /></div>
        <div>{text}</div>
    </div>
  )
}

export default CustomButton