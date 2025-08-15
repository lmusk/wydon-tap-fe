import { FC, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Skeleton } from '@nextui-org/react';
import FlashCard from '@/components/FlashCard';
import TabBar from '@/components/TabBar';
import YesSwiper from '@/components/YesSwiper';
import PageWrapper from '@/layout/PageWrapper';
import { fetchData } from '@/utils/api';
import EmptyFlashes from './empty-flashes';
import { IFlashItem } from '../../types/flash';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getEndTicketState, getNewTicketState } from '@/store/socket.selectors';
import { flashActions } from '@/store/flash.slice';

const FlashesPage: FC = () => {
    const newTicketState = useAppSelector(getNewTicketState);
    const endTicketState = useAppSelector(getEndTicketState);
    const dispatch = useAppDispatch();
    const { t } = useTranslation();
    const [page, setPage] = useState<string>('open');
    const [flashes, setFlashes] = useState<IFlashItem[]>([]);
    const [endFlashes, setEndFlashes] = useState<IFlashItem[]>([]);
    const [showFlashes, setShowFlashes] = useState<IFlashItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const init = useCallback(async () => {
        const { result } = await fetchData('/flashs/getList', { openstatus: 'open', limit: 10 });
        if (result && result.openFlashes) {
            setFlashes(result.openFlashes);
            const openFlashIds = result.openFlashes.filter((flash: IFlashItem) => flash.openstatus === 'open');
            const flashIds = openFlashIds.map((flash: IFlashItem) => flash.flash_id);
            localStorage.setItem('flash_ids', JSON.stringify(flashIds));
            dispatch(flashActions.setHasBadge(false));
        }

        if (result && result.endFlashes) {
            setEndFlashes(result.endFlashes);
        }

        setLoading(false);
    }, []);

    useEffect(() => {
        if (newTicketState || endTicketState) init();
    }, [newTicketState, endTicketState]);

    useEffect(() => {
        init();
    }, []);

    useEffect(() => {
        if (flashes.length) {
            let newFlashes: IFlashItem[] = [];
            if (page === 'open') {
                newFlashes = flashes.filter(
                    (item) => item.openstatus === 'open' && item.startdate <= new Date().valueOf() / 1000
                );
            } else if (page === 'Flash') {
                newFlashes = flashes.filter(
                    (item) =>
                        item.openstatus === 'open' &&
                        item.type === 'Flash' &&
                        item.startdate <= new Date().valueOf() / 1000
                );
            } else if (page === 'SuperFlash') {
                newFlashes = flashes.filter(
                    (item) =>
                        item.openstatus === 'open' &&
                        item.type === 'SuperFlash' &&
                        item.startdate <= new Date().valueOf() / 1000
                );
            }
            setShowFlashes(newFlashes);
        }
    }, [page, flashes]);

    return (
        <PageWrapper
            title={page !== 'end' ? t('flashes') : t('ended')}
            subtitle={page !== 'end' ? t('chooseYouFlashAndWin') : t('allTheEndedFlash')}
            scrollable={true}
            topContent={
                <TabBar
                    className="flex justify-start gap-2 rounded-[36px] border bg-white border-white/40 p-1  mt-4"
                    tabs={[
                        {
                            name: t('active'),
                            isActive: page === 'open',
                            classProps: 'w-[65px] h-[30px]',
                            fontProps: '!text-[10px] !font-medium leading-[12.19px] text-center',
                            onClick: () => {
                                setPage('open');
                            }
                        },
                        {
                            name: t('flash'),
                            isActive: page === 'Flash',
                            classProps: 'w-[65px] h-[30px]',
                            fontProps: '!text-[10px] !font-medium leading-[12.19px] text-center',
                            onClick: () => {
                                setPage('Flash');
                            }
                        },
                        {
                            name: t('superFlash'),
                            isActive: page === 'SuperFlash',
                            classProps: 'w-[65px] h-[30px] text-nowrap',
                            fontProps: '!text-[10px] !font-medium leading-[12.19px] text-center',
                            hasShadow: true,
                            onClick: () => {
                                setPage('SuperFlash');
                            }
                        },
                        {
                            name: t('ended'),
                            isActive: page === 'end',
                            classProps: 'w-[65px] h-[30px]',
                            fontProps: '!text-[10px] !font-medium leading-[12.19px] text-center',
                            onClick: () => {
                                setPage('end');
                            }
                        }
                    ]}
                />
            }
        >
            {loading ? (
                <div className="flex flex-col gap-2 w-full items-center">
                    <Skeleton className="w-[80%] h-[45px] mb-2 rounded-md" />
                    <div className="bg-white rounded-2xl w-full h-[450px] p-5 flex flex-col items-center">
                        <div className="flex justify-between items-center w-full">
                            <Skeleton className="w-[80px] h-[20px] mb-2 rounded-full" />
                            <Skeleton className="w-[80px] h-[20px] mb-2 rounded-full" />
                        </div>
                        <Skeleton className="w-full h-[45px] mt-14 rounded-full" />
                        <Skeleton className="w-[90%] h-[80px] mt-5 rounded-sm" />
                        <Skeleton className="w-[50%] h-[40px] mt-5 rounded-full" />
                        <div className="flex w-[90%] items-end justify-between mt-5">
                            <Skeleton className="w-[80px] h-[40px] mb-2 rounded-full" />
                            <Skeleton className="w-[80px] h-[20px] mb-2 rounded-full" />
                        </div>
                        <Skeleton className="w-[90%] h-[50px] mt-5 rounded-full" />
                    </div>
                    {/* {[...Array(3)].map((_, index) => (
                        <Skeleton key={index} className="w-full h-[48px] rounded-md mt-1" />
                    ))} */}
                </div>
            ) : (
                <div className="w-full h-full flex flex-row justify-center items-start">
                    {page !== 'end' ? (
                        showFlashes.length > 0 ? (
                            <>
                                <YesSwiper
                                    slides={showFlashes.map((item, key) => (
                                        <FlashCard data={item} key={key} status={page} />
                                    ))}
                                />
                                {showFlashes.length > 1 && (
                                    <>
                                        <button className="absolute w-20 h-10 left-1 top-1/2 z-10 rounded-full border border-white border-solid flex justify-center items-center backdrop-blur-lg  yes-swiper-prev-button">
                                            <img
                                                src="/images/flashes/direction.png"
                                                alt=""
                                                className="w-[30px] h-[30px]"
                                            />
                                        </button>
                                        <button className="absolute w-20 h-10 right-1 top-1/2 z-10 rounded-full border border-white border-solid flex justify-center items-center backdrop-blur-lg  yes-swiper-next-button">
                                            <img
                                                src="/images/flashes/direction.png"
                                                alt=""
                                                className="w-[30px] h-[30px] rotate-180"
                                            />
                                        </button>
                                    </>
                                )}
                            </>
                        ) : (
                            <EmptyFlashes />
                        )
                    ) : endFlashes.length > 0 ? (
                        <>
                            <YesSwiper
                                slides={endFlashes.map((item, key) => (
                                    <FlashCard data={item} key={key} status={page} />
                                ))}
                            />
                            {endFlashes.length > 1 && (
                                <>
                                    <button className="absolute w-20 h-10 left-1 top-1/2 z-10 rounded-full border border-white border-solid flex justify-center items-center backdrop-blur-lg  yes-swiper-prev-button">
                                        <img
                                            src="/images/flashes/direction.png"
                                            alt=""
                                            className="w-[30px] h-[30px]"
                                        />
                                    </button>
                                    <button className="absolute w-20 h-10 right-1 top-1/2 z-10 rounded-full border border-white border-solid flex justify-center items-center backdrop-blur-lg  yes-swiper-next-button">
                                        <img src="/images/flashes/direction.png" alt="" className="w-[30px] h-[30px] rotate-180" />
                                    </button>
                                </>
                            )}
                        </>
                    ) : (
                        <EmptyFlashes />
                    )}
                </div>
            )}
        </PageWrapper>
    );
};

export default FlashesPage;
