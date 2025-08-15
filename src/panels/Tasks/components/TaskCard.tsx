import { ITask } from "@/types/task";
// image
import CompleteIcon from '@/assets/icons/complete.svg';
import NewWindowIcon from '@/assets/icons/new-window.svg';
import ArrowRightIcon from '@/assets/icons/arrow-right.svg';
import { formatNumber } from "@/utils/formatTypes";
import { useTranslation } from "react-i18next";

const TaskCard = ({ task, goToModal }: { task: ITask, goToModal: (channel: any) => void }) => {
    const { t } = useTranslation();

    const rewardType = task.reward_type.split("+").map((type: string) => type === 'FREE_TICKET' ? 'Free Ticket' : "WPTS")
    const rewardImg = task.reward_type.split("+").map((type: string) => type === 'FREE_TICKET' ? './images/coins/free-ticket.png' : './images/coins/wydon.png');
    const rewardValue = task.reward_value.split("+").map((value: string) => Number(value));

    return (
        <div className='flex flex-col justify-center items-center gap-3 bg-[#FFFFFF] rounded-2xl p-[10px]'>
            {/* <p className={`text-[15px]  text-center ${task.category === 'FLASHES' ? 'text-[#25262680] font-semibold' : 'font-bold text-[#252626]'}`}>{task.title}</p> */}
            <p className={`text-[15px]  text-center  font-bold text-[#252626]`}>{task.title}</p>
            <img className='w-12 h-12' src={task.image} alt='icon' />
            {task.completion_status && task.task_status === 'claim' ?
                <div onClick={() => goToModal(task)} className='w-full bg-[#E8F6E1] py-2 rounded-2xl p-[10px] flex items-center justify-center gap-2'>
                    <CompleteIcon />
                    <p className={`text-xstext-[#252626] font-bold`}>{t('Completed')}</p>
                </div> :
                <div onClick={() => goToModal(task)} className="w-full flex items-center justify-center gap-1 bg-[#F2F3F4] py-2 rounded-2xl px-1">
                    <div className="flex flex-col gap-1">
                        {rewardType.map((type, index) => (
                            <div className="flex gap-1" key={index}>
                                <img src={rewardImg[index]} className="w-[15px] h-[15px]" alt="wydon" />
                                <p className="text-[#252626] text-xs font-bold">+{formatNumber(rewardValue[index])}</p>
                                <p className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis text-[#252626] font-bold`}>{type}</p>
                            </div>
                        ))}
                    </div>
                    {task.category === 'FLASHES' ?
                        <ArrowRightIcon className="min-w-5 min-h-3" /> :
                        <NewWindowIcon className="min-w-5 min-h-3" />
                    }
                </div>
            }
        </div>
    )
}

export default TaskCard;