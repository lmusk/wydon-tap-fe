import { FC } from 'react';
import { ITicketItem } from '@/types/ticket';
import clsx from 'clsx';
import styles from './style.module.scss';
import { separateTonAddress } from '@/utils/ton';
import { useTranslation } from 'react-i18next';

type IProps = {
    ticket: ITicketItem;
    flash_id: string;
    price: number;
};

const TicketItem: FC<IProps> = ({ flash_id, price, ticket }) => {
    const { t } = useTranslation();
    return (
        <div
            className={clsx('flex flex-col w-full gap-4 p-4 bg-gray-100 rounded-xl', {
                [styles['win-ticket']]: ticket.status === 'win'
            })}
        >
            <div className="flex flex-row justify-between">
                <div className="flex flex-col gap-2">
                    <span className="text-sm opacity-50">{t('ticketID')}</span>
                    <span>{ticket.ticket_id.replace(`${flash_id}-`, '')}</span>
                </div>
                <div className="flex flex-col gap-2 text-end">
                    <span className="text-sm opacity-50">{t('orderDate')}</span>
                    <span>
                        {new Date(ticket.timestamp).toLocaleDateString('en-US', {
                            day: '2-digit',
                            month: 'short'
                        })}
                    </span>
                </div>
            </div>
            <div className="flex flex-row justify-between">
                <div className="flex flex-col gap-2">
                    <span className="text-sm opacity-50">TX ID</span>
                    <span className="underline">
                        <a href={`https://tonviewer.com/transaction/${ticket.hash}`} target="_blank">
                            {separateTonAddress(ticket.hash)}
                        </a>
                    </span>
                </div>
                <div className="flex flex-col gap-2 text-end">
                    <span className="text-sm opacity-50">{t('price')}</span>
                    <span>$ {Number(price).toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export default TicketItem;
