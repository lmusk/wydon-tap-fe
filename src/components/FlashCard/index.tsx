import { FC } from 'react';
import { IFlashItem } from '@/types/flash';
import { Header } from './Header';
import PriceSection from './PriceSection';
import PrizeSection from './PrizeSection';
import WinningSection from './WinningSection';
import { t } from 'i18next';

type IProps = {
    data: IFlashItem;
    status: string;
};

const FlashCard: FC<IProps> = ({ data, status }) => {
    return (
        <div className={`overflow-auto shadow-md rounded-3xl mb-5 w-full`}>
            <Header data={data} />
            <div className={`p-4`} style={{ background: data.flash_color }}>
                <div className="mb-4">
                    <PrizeSection className="p-4" data={data} />
                    {status === 'end' && <WinningSection className="p-4 mt-6" data={data} />}
                    <div className={`flex flex-col items-center gap-1 mt-${status === 'end' ? 5 : 4}`}>
                        <span className="text-sm text-gray-500">{t('flashID')}</span>
                        <span className="font-bold text-gray-700 text-base capitalize">{data.flash_id}</span>
                    </div>
                </div>
                {data.openstatus === 'open' ? <PriceSection data={data} /> : <></>}
            </div>
        </div>
    );
};

export default FlashCard;
