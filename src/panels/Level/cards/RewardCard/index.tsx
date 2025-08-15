import { FC } from 'react';
import Img from '@/components/Img/Img';
import { getDiscountSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import { useTranslation } from 'react-i18next';

const RewardCard: FC = () => {
    const { t } = useTranslation();
    const discount = useAppSelector(getDiscountSelector);

    const nextDiscount = () => {
        if ((discount || 0) + 5 === 100) {
            return 'x1 Free Ticket'
        } else {
            return `${(discount || 0) + 5}% ${t('discount')}`
        }
    }

    return (
        <div className="bg-[#f6eed1cc] p-5 rounded-2xl flex justify-center gap-5 items-center">
            <div className="flex flex-row items-center gap-3">
                <div className="flex flex-col gap-1.5">
                    <span className="text-base font-semibold">{t('reward')}</span>
                    <span className="text-xs font-normal">{t('discount')}</span>
                </div>
            </div>
            <Img src="/images/coins/wydon.png" alt="reward" className="w-10 h-10" />
            <span className="text-base font-semibold">
                {nextDiscount()}
                <p>500 WPTS</p>
            </span>
        </div>
    );
};

export default RewardCard;
