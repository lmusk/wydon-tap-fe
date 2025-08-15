import { FC, useEffect, useState } from 'react';
import { Divider } from '@nextui-org/react';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/Button';
import Img from '@/components/Img/Img';
import StatusIndicator from '@/components/StatusIndicator';
import Timer from '@/components/Timer';
import { ROUTE_FLASHES } from '@/routes';
import Polygon from './polygon.svg';
import styles from './style.module.scss';
import TicketItem from './TicketItem';
import { IFlashTicketItem } from '@/types/ticket';
import { t } from 'i18next';

interface TicketCardProps {
    flash: IFlashTicketItem;
}

const TicketCard: FC<TicketCardProps> = ({ flash }) => {
    const [collapsed, setCollapsed] = useState(true);

    const fixedJson = flash.imgs.replace(/'/g, '"');
    const parsedArray = JSON.parse(fixedJson);
    const img = parsedArray[0];

    return (
        <div
            className={clsx('flex flex-col items-center p-2 bg-white rounded-xl', {
                [styles['win-bg']]: flash.status === 'win',
                [styles['lost-bg']]: flash.status === 'lost',
                'bg-slate-300': flash.status === 'active'
            })}
        >
            <div className="flex flex-row w-full">
                <div className="w-full h-full bg-gray-100 rounded-xl">
                    <div className="flex flex-col gap-2 p-2">
                        <StatusIndicator data={flash} />
                        <div className="flex flex-row justify-between w-full">
                            <Img
                                src={img}
                                className="w-20 h-15 rounded-xl"
                                style={{
                                    objectFit: 'cover'
                                }}
                            />
                            <div className="flex flex-col justify-end">
                                <div className="flex flex-col items-end ">
                                    <span className="text-xs opacity-50">{t('orderDate')}</span>
                                    <span className="text-sm font-bold">
                                        {new Date(flash.tickets[0].timestamp).toLocaleDateString('en-US', {
                                            day: '2-digit',
                                            month: 'short'
                                        })}
                                    </span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-xs opacity-50">{t('total')}</span>
                                    <span className="text-sm font-bold">
                                        $ {(flash.estprice * flash.tickets.length).toFixed(2)}
                                    </span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-xs opacity-50 capitalize">{t('tickets')}</span>
                                    <span className="text-sm font-bold">
                                        {flash.tickets.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <Divider />
                        <div className="flex flex-col gap-1">
                            <span className="text-xs opacity-50">{t('flashID')}</span>
                            <span className="font-bold ">{flash.flash_id}</span>
                        </div>
                    </div>
                </div>
                <div className={clsx('w-48 bg-gray-100 h-full rounded-xl relative', styles['right-panel'])}>
                    <RightPanelContent flash={flash} status={flash.status} />
                </div>
            </div>
            <div
                className={clsx('flex flex-col w-full gap-2 overflow-hidden transition-all duration-300', {
                    'h-0': collapsed,
                    'h-auto pt-2': !collapsed
                })}
            >
                {flash.tickets.map((item, key) => (
                    <TicketItem flash_id={flash.flash_id} price={flash.estprice} ticket={item} key={key} />
                ))}
            </div>
            <div
                className="flex flex-row items-center gap-2 pt-2 cursor-pointer"
                onClick={() => setCollapsed(!collapsed)}
            >
                <Polygon
                    className={clsx('w-3 h-3 transition-transform duration-300', {
                        'rotate-180': !collapsed
                    })}
                />
                <span className='font-bold'>{collapsed ? t('viewAll') : t('hide')}</span>
            </div>
        </div>
    );
};

interface RightPanelProps {
    flash: IFlashTicketItem;
    status: string;
}

const RightPanelContent: FC<RightPanelProps> = ({ flash, status }) => {
    const navigate = useNavigate();
    const [lang, setLang] = useState('en');
    useEffect(() => {
        const lang = localStorage.getItem('lang');
        setLang(lang || 'en');
    }, []);
    if (status === 'active') {
        return (
            <div className="flex flex-col justify-around w-full h-full pt-4 pl-2 pr-2 pb-4">
                <div>
                    <div className="flex flex-row justify-between w-full">
                        <div className="flex flex-col items-start">
                            <span className="text-[8px] opacity-50">{t('started')}</span>
                            <span className="text-[12px] font-bold">
                                {new Date(flash.startdate * 1000).toLocaleDateString('en-US', {
                                    day: '2-digit',
                                    month: 'short'
                                })}
                            </span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[8px] opacity-50 font-bold">{t('end')}</span>
                            <span className="text-[12px] font-bold">
                                {new Date(flash.enddate * 1000).toLocaleDateString('en-US', {
                                    day: '2-digit',
                                    month: 'short'
                                })}
                            </span>
                        </div>
                    </div>
                    <Timer data={flash} variant="small" />
                </div>
                <Button className="p-1" onClick={() => navigate(ROUTE_FLASHES)}>
                    <span className={'text-[12px] text-white'}>{t('viewFlash')}</span>
                </Button>
            </div>
        );
    }

    if (status === 'lost') {
        return (
            <div className="flex flex-col justify-center gap-5 w-full h-full p-2">
                <span className={`${lang === 'ru' ? 'text-[0.9rem]' : 'text-xl'} text-center text-red-700 font-bold`}>
                    {t('tryAgain')}
                </span>
                <div className="flex flex-row justify-between w-full">
                    <div className="flex flex-col items-start">
                        <span className="text-[8px] opacity-50">{t('started')}</span>
                        <span className="text-xs font-bold text-nowrap">
                            {new Date(flash.startdate * 1000).toLocaleDateString('en-US', {
                                day: '2-digit',
                                month: 'short'
                            })}
                        </span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-[8px] opacity-50">{t('end')}</span>
                        <span className="text-xs font-bold text-nowrap">
                            {new Date(flash.enddate * 1000).toLocaleDateString('en-US', {
                                day: '2-digit',
                                month: 'short'
                            })}
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    if (status === 'win') {
        return (
            <div className="flex flex-col items-center justify-around w-full h-full p-2">
                <Img
                    src={flash.winmov}
                    className="w-20 h-20"
                    style={{
                        objectFit: 'cover'
                    }}
                />
                <div className="flex flex-row justify-between w-full">
                    <div className="flex flex-col items-start">
                        <span className="text-[8px] opacity-50">{t('started')}</span>
                        <span className="text-xs font-bold text-nowrap">
                            {new Date(flash.startdate * 1000).toLocaleDateString('en-US', {
                                day: '2-digit',
                                month: 'short'
                            })}
                        </span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-[8px] opacity-50">{t('end')}</span>
                        <span className="text-xs font-bold text-nowrap">
                            {new Date(flash.enddate * 1000).toLocaleDateString('en-US', {
                                day: '2-digit',
                                month: 'short'
                            })}
                        </span>
                    </div>
                </div>
            </div>
        );
    }
};

export default TicketCard;
