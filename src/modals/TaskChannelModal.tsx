import { FC, useState } from 'react';
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import NewWindowIcon from '@/assets/icons/white-new-window.svg';
import WhiteArrowRightIcon from '@/assets/icons/white-arrow-right.svg';
import XIcon from '@assets/icons/x.svg';
import CompleteIcon from '@/assets/icons/complete.svg';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getDiscountSelector, getFreeticketSelector, getWptsSelector } from '@/store/app.selectors';
import tg from '@/telegram';
import useModal from '@hooks/useModal';
import { fetchData } from '@utils/api';
import { MODAL_TASK_CHANNEL } from '../routes';
import "./taskmodal.css";
import { encryptData, makeSignatureBase64 } from '@/utils/utils';
import { env } from '@/envs';

const TaskChannelModal: FC = ({ }) => {
    const navigate = useNavigate();
    const wpts = useAppSelector(getWptsSelector);
    const freeTicket = useAppSelector(getFreeticketSelector);
    const discount = useAppSelector(getDiscountSelector);
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const { activeModal, setActiveModal, activeModalParams, modalState, setModalState } = useModal();

    const category =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['category']
            : null;
    const taskId =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['id']
            : null;

    const taskHistoryId =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['taskHistoryId']
            : null;

    const title =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['title']
            : '';
    const taskStatus =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['task_status']
            : '';

    const completionStatus = activeModalParams && typeof activeModalParams === 'object'
        ? // @ts-expect-error missing type
        activeModalParams['completion_status']
        : false;

    const image =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['image']
            : '';

    const reward_value =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['reward_value'].split("+").map((value: string) => Number(value))
            : null;

    const reward_type =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['reward_type'].split("+").map((type: string) => type === 'FREE_TICKET' ? 'Free Ticket' : "WPTS")
            : null;

    const redirect_link =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['redirect_link']
            : '';

    const rewardImg = activeModalParams && typeof activeModalParams === 'object'
        ? // @ts-expect-error missing type
        activeModalParams['reward_type'].split("+").map((type: string) => type === 'FREE_TICKET' ? './images/coins/free-ticket.png' : './images/coins/wydon.png')
        : './images/coins/wydon.png';

    const id =
        activeModalParams && typeof activeModalParams === 'object'
            ? // @ts-expect-error missing type
            activeModalParams['id']
            : null;

    const check = async () => {
        // if (activeTime === 0) return setActiveTime(Date.now() + 5000);
        // if (activeTime > Date.now()) return;
        // setActiveTime(0);
        const { signatureBase64, pubKey } = await makeSignatureBase64(JSON.stringify({ id }));
        const response = await fetchData('/tasks/check', {
            id,
            signatureBase64,
            pubKey
        });

        if (response.error) {
            return false;
        }

        // onClose();
        setModalState(id);
        return true;
    };

    const handleStart = async (onClose: () => void) => {
        if (category === 'FLASHES') {
            onClose();
            navigate('/flashes');
        } else if (title === 'Connect your TON Wallet') {
            navigate('/wallet');
            onClose();
        } else {
            await check();
            if (redirect_link.includes("https://t.me")) {
                tg.openTelegramLink(redirect_link);
                return;
            }
            tg.openLink(redirect_link);
        }
    }

    const claimReward = async () => {
        const data = JSON.stringify({ task_id: taskId, task_history_id: taskHistoryId });
        const { signatureBase64, pubKey } = await makeSignatureBase64(data);
        const encryptedData = encryptData(data, env.secretKey);

        const response = await fetchData('/tasks/claim', {
            encryptedData,
            signatureBase64,
            pubKey,
        });
        if (response.error) {
            return false;
        }

        const result = response.result;
        if (result.status === 'ok') {
            const rewardValues = result.rewardValue.split("+");
            result.rewardType.split("+").map((type: string, index: number) => {
                if (type === 'FREE_TICKET') {
                    dispatch(appActions.setFreeTicket(Number(rewardValues[index]) + Number(freeTicket)));
                }

                if (type === 'DISCOUNT') {
                    if (Number(rewardValues[index]) + Number(discount) >= 100)
                        dispatch(appActions.setDiscount(Number(rewardValues[index]) + Number(discount)));
                    else {
                        const overFlow = (Number(rewardValues[index]) + Number(discount)) % 100;
                        dispatch(appActions.setFreeTicket(overFlow + Number(freeTicket)));
                        dispatch(appActions.setDiscount((Number(rewardValues[index]) + Number(discount)) - 100 * overFlow));
                    }
                }

                if (type === 'WPTS') {
                    dispatch(appActions.setWpts(Number(rewardValues[index]) + Number(wpts)));
                }
            })
            const event = new Event('TASKS_UPDATE');
            document.dispatchEvent(event);
        }
        setModalState(id);
        return true;
    }

    return (
        <Modal isOpen={activeModal === MODAL_TASK_CHANNEL} placement="bottom" onClose={() => setActiveModal(null)}>
            <ModalContent className='modal-close'>
                {(onClose) => (
                    <>
                        <div className='w-full h-full bg-transparent' onClick={onClose} />
                        <div className='relative py-20 px-5 flex justify-center items-center flex-col gap-5 bg-[#f0f0f0] rounded-2xl' >
                            <div className='absolute -top-8 right-3' onClick={onClose} >
                                <XIcon />
                            </div>
                            <p className='text-xl font-semibold text-[#000000] text-center'>{title}</p>
                            <img src={image} alt='img' />
                            <div>
                                {reward_type.map((type: string, index: number) => (
                                    <div className='flex justify-center items-center gap-1' key={index}>
                                        <img src={rewardImg[index]} className='w-6 h-6' />
                                        <p className='text-lg text-[#252626] font-medium'>+{reward_value[index]}</p>
                                        <p className='text-lg text-[#25262680] font-medium'>{reward_type[index]}</p>
                                    </div>
                                ))}
                            </div>
                            {!completionStatus ?
                                <div className='flex gap-2 items-center justify-center w-full'>
                                    <button className='rounded-[100px] p-[10px] bg-[#FFFFFF] w-full' onClick={onClose}>{t('Back')}</button>
                                    {category === 'FLASHES' ?
                                        <button
                                            onClick={() => handleStart(onClose)}
                                            className='flex gap-1 w-full rounded-[100px] bg-[#242626] p-[10px] items-center justify-center text-[15px] text-[#F2F3F4]'
                                        >
                                            {t('Go')} <WhiteArrowRightIcon />
                                        </button>
                                        : <button
                                            onClick={() => handleStart(onClose)}
                                            className='flex gap-1 w-full rounded-[100px] bg-[#242626] p-[10px] items-center justify-center text-[15px] text-[#F2F3F4]'
                                        >
                                            {t('Start')} <NewWindowIcon />
                                        </button>}
                                </div> :
                                <div className='w-full gap-3 flex flex-col'>
                                    <div className='flex gap-2 items-center justify-center w-full'>
                                        <button className='rounded-[100px] p-[10px] bg-[#FFFFFF] w-full' onClick={() => handleStart(onClose)}>{t('Retry')}</button>
                                        <button
                                            disabled={taskStatus === 'claim'}
                                            onClick={() => claimReward()}
                                            className={`flex gap-1 w-full rounded-[100px] p-[10px] items-center justify-center text-[15px] text-[#F2F3F4]`}
                                            style={{ backgroundColor: `${taskStatus === 'claim' ? '#2426264D' : '#242626'}` }}
                                        >
                                            {t('Claim')}
                                        </button>
                                    </div>
                                    <div className='w-full items-center justify-center flex gap-1'>
                                        <CompleteIcon />
                                        <p className='text-xs font-medium text-[#25262680]'>{t('Completed')}</p>
                                    </div>
                                </div>
                            }
                        </div>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default TaskChannelModal;
