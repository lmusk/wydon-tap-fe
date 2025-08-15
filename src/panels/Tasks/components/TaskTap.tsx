import DarkFlashIcon from '@/assets/icons/dark-flash.svg';
import WhiteFlashIcon from '@assets/icons/white-flash.svg';

interface ITaskTap {
    active: boolean;
    category: string;
    count: number;
    title: string;
    setCategory: (value: string) => void;
}

const TaskTap = ({ active, category, count, title, setCategory }: ITaskTap) => {
    return (
        <div className="w-full relative" onClick={() => setCategory(category)}>
            <div className={`flex items-center justify-center gap-1 h-[40px] p-[1px] rounded-2xl border border-solid border-[#FFFFFF] w-full ${active ? 'bg-[#242626]' : 'bg-[#FFFFFF]'}`}>
                <p className={`font-medium text-[13px] ${active ? 'text-[#F2F3F4]' : 'text-[#24262680]'}`}>{title}</p>
                {category === 'FLASHES' && (!active ? <DarkFlashIcon /> : <WhiteFlashIcon />)}
            </div>
            {count > 0 && <div className="flex items-center justify-center absolute -top-[10px] h-5 rounded-2xl p-[5px] right-0 border border-solid border-[#FFFFFF] bg-[#F7F7F5]">
                <p className="font-semibold text-[15px] text-[#242626]">{count}</p>
            </div>}
        </div>
    )
}

export default TaskTap;