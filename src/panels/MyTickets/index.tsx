import { FC, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Skeleton, Switch } from '@nextui-org/react';
import PageWrapper from '@/layout/PageWrapper';
import { IFlashTicketItem, ITicketItem } from '@/types/ticket';
import { fetchData } from '@/utils/api';
import EmptyTicketCard from './empty-tickets';
import TicketCard from './TicketCard';

type IProps = {
    screenMode: boolean
}

const MyTickets: FC<IProps> = ({ screenMode }) => {
    const { t } = useTranslation();
    const [allFlashs, setAllFlashs] = useState<IFlashTicketItem[]>([]);
    const [flashs, setFlashs] = useState<IFlashTicketItem[]>([]);
    const [iswon, setIsWon] = useState<boolean>(false);
    const [page, setPage] = useState(1);

    const count = 10;

    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(true);

    const init = useCallback(async () => {
        const response = await fetchData('/ticket/myticket');
        if (response.result.status && response.result.data.length) {
            if (response.result.data.length < count) {
                setHasMore(false);
            }
            const rdata: IFlashTicketItem[] = [];
            for (const item of response.result.data) {
                const iswin = item.tickets.findIndex((_ticket: ITicketItem) => _ticket.status === 'win') > -1;
                const islost = item.tickets.findIndex((_ticket: ITicketItem) => _ticket.status === 'lost') > -1;
                const _status = iswin ? 'win' : islost ? 'lost' : 'active';
                item.status = _status;
                rdata.push(item);
            }
            setAllFlashs([...rdata]);
        }
        setLoading(false);
    }, []);

    const updatePage = () => {
        const newPage = page + 1
        setPage(newPage)
        if (newPage * count >= allFlashs.length) {
            setHasMore(false)
        }
    }

    useEffect(() => {
        setPage(1);
        if (iswon) {
            const rdata = allFlashs.filter((_item) => _item.status === 'win');
            setFlashs([...rdata]);
        } else {
            setFlashs(allFlashs);
        }
    }, [iswon, allFlashs]);

    useEffect(() => {
        init();
    }, []);

    return (
        <PageWrapper title={t('myTickets')} subtitle={t('canSeeAllYourTickets')}>
            <div className={`flex flex-col w-full gap-4 ${screenMode ? 'h-[calc(100vh-265px)]' : 'h-[calc(100vh-190px)]'} `}>
                {loading ? (
                    <div className="flex flex-col gap-2 items-end">
                        <Skeleton className="w-[50%] h-[35px] rounded-full" />
                        <div className="w-full bg-white p-1 gap-1 flex flex-col rounded-xl">
                            {[...Array(3)].map((_, index) => (
                                <Skeleton key={index} className="w-full h-[150px] rounded-xl" />
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex flex-row justify-end w-full">
                            <div className="flex flex-row items-center gap-2 py-1 bg-white rounded-full">
                                <span className="px-4 font-medium text-lg text-[#24262680]">{t('wonOnly')}</span>
                                <Switch
                                    classNames={{
                                        wrapper: 'bg-gray-400'
                                    }}
                                    defaultSelected={iswon}
                                    onClick={() => setIsWon(!iswon)}
                                />
                            </div>
                        </div>
                        {flashs.length > 0 ? (
                            <div className="flex flex-col w-full h-full gap-2 overflow-y-auto rounded-xl">
                                {flashs.slice(0, page * count).map((flash, key) => (
                                    <TicketCard flash={flash} key={key} />
                                ))}
                                {hasMore ? (
                                    <div className="flex flex-row justify-center gap-2 pt-2 cursor-pointer" onClick={() => updatePage()}>
                                        <span className="font-bold underline underline-offset-4">{t('showmore')}</span>
                                    </div>
                                ) : (
                                    <></>
                                )}
                            </div>
                        ) : (
                            <div className="w-full h-full flex flex-row justify-center items-start">
                                <EmptyTicketCard status={iswon ? 'wining ' : ''} />
                            </div>
                        )}
                    </>
                )}
            </div>
        </PageWrapper>
    );
};

export default MyTickets;
