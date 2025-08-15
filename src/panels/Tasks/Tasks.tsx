import { FC, useEffect, useState } from 'react';
import { Skeleton } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { MODAL_TASK_CHANNEL } from '@/routes';
// layout
import PageWrapper from '@/layout/PageWrapper';
// hook
import useModal from '@hooks/useModal';
// components
import Img from '@components/Img/Img';
import IndicatorButton from '@/components/IndicatorButton';
import TaskTimer from '@/components/Timer/taskTimer';
// utils
import { fetchData } from '@utils/api';
import { formatNumberWithSpaces } from '@utils/mathUtils';
// store
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getWptsSelector } from '@/store/app.selectors';
import { socketActions } from '@/store/socket.slice';
// css
import TaskTap from './components/TaskTap';
import "./tasks.css";
import TaskCard from './components/TaskCard';
import { ITask } from '@/types/task';

const Tasks: FC = () => {
    const dispatch = useAppDispatch();
    const [tasks, setTasks] = useState<any>(null);
    const [tasksLoading, setTasksLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    const [counts, setCounts] = useState<any>(null);
    const wpts = useAppSelector(getWptsSelector);

    const [category, setCategory] = useState<string>('DAILY');

    const { t } = useTranslation();

    const { setActiveModal, activeModal, modalState, setModalState } = useModal();

    useEffect(() => {
        getTasks();
    }, [category])

    useEffect(() => {
        fetch().then();
        createEventListeners();

        return () => {
            removeEventListeners();
        };
    }, []);

    useEffect(() => {
        if (modalState) {
            handleModalState();
        }
    }, [modalState])

    const handleModalState = async () => {
        await fetch();
        await getTasks();
        setModalState(null);
    }

    const createEventListeners = () => {
        document.addEventListener('TASKS_UPDATE', fetch);
    };

    const removeEventListeners = () => {
        document.removeEventListener('TASKS_UPDATE', fetch);
    };

    const getTasks = async () => {
        const response = await fetchData('/tasks/get', { taskType: category });
        if (response.error || !response.result.channels) {
            return;
        }
        if (modalState) {
            const selectedTask = response.result.channels.find((item: any) => item.id === modalState);
            if (selectedTask) {
                setActiveModal(MODAL_TASK_CHANNEL, selectedTask);
            }
        }
        setTasks(response.result);
        setLoading(false);
    }

    const fetch = async () => {
        const response = await fetchData('/tasks/get-not-completed-tasks-count');

        if (response.error || !response.result.counts) {
            return;
        }

        setCounts(response.result.counts);
        dispatch(socketActions.setTaskHasBadge(false));
        setTasksLoading(false);
    };

    const goToModal = (task: any) => {
        setActiveModal(MODAL_TASK_CHANNEL, task);
    };

    return (
        <PageWrapper
            title={t('tasks')}
            subtitle={t('completetaskstoearnwpts')}
            scrollable={true}
        >
            {tasksLoading ?
                <div className='w-full'>
                    <div className='w-full flex justify-end mb-2'>
                        <Skeleton className='w-1/2 h-[45px] rounded-[50px]' />
                    </div>
                    <div className='flex w-full bg-[#FFFFFF80] gap-5 p-[10px] rounded-3xl'>
                        <div className='w-full relative'>
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[40px]' />
                            <Skeleton className='absolute right-0 -top-2 w-[30px] h-[20px] bg-[#D8D8D8] rounded-2xl' />
                        </div>
                        <div className='w-full relative'>
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[40px]' />
                            <Skeleton className='absolute right-0 -top-2 w-[30px] h-[20px] bg-[#D8D8D8] rounded-2xl' />
                        </div>
                        <div className='w-full relative'>
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[40px]' />
                            <Skeleton className='absolute right-0 -top-2 w-[30px] h-[20px] bg-[#D8D8D8] rounded-2xl' />
                        </div>
                    </div>
                </div> :
                <div className='w-full flex flex-col gap-2'>
                    <div className='w-full flex justify-end pr-4'>
                        <IndicatorButton
                            small
                            icon={<Img src="/images/coins/wydon.png" />}
                            label={wpts ? formatNumberWithSpaces(wpts) : 0}
                            iconDirection="right"
                        />
                    </div>
                    <div className='flex items-center gap-2 h-[56px] w-full rounded-[25px] p-[10px] bg-[#FFFFFF80] border border-solid'>
                        <TaskTap setCategory={setCategory} active={category === 'DAILY'} category='DAILY' title={t('daily')} count={counts ? counts['DAILY'] : 0} />
                        <TaskTap setCategory={setCategory} active={category === 'FLASHES'} category='FLASHES' title={t('flashes')} count={counts ? counts['FLASHES'] : 0} />
                        <TaskTap setCategory={setCategory} active={category === 'ACHIEVEMENTS'} category='ACHIEVEMENTS' title={t('achievement')} count={counts ? counts['ACHIEVEMENTS'] : 0} />
                    </div>
                    {category === 'DAILY' && <TaskTimer timezone={tasks?.timezone || ''} />}
                    {loading ?
                        <div className='grid grid-cols-2 gap-[10px] p-[10px] bg-[#FFFFFF80] rounded-2xl'>
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[127px]' />
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[127px]' />
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[127px]' />
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[127px]' />
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[127px]' />
                            <Skeleton className='rounded-2xl p-[1px] relative w-full h-[127px]' />
                        </div> :
                        <div className='grid grid-cols-2 gap-[10px] p-[10px] bg-[#FFFFFF80] rounded-2xl'>
                            {tasks !== null && tasks?.channels?.map((task: ITask, index: number) => (
                                <TaskCard key={index} task={task} goToModal={goToModal} />
                            ))}
                        </div>
                    }
                </div>
            }
        </PageWrapper >
    );
};

export default Tasks;
