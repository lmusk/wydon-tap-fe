import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import Cell from '@components/Cell/Cell';
import CellContainer from '@components/CellContainer/CellContainer';
import IconText from '@components/IconText/IconText';
import Img from '@components/Img/Img';

const InviteInfo: FC = () => {
    const { t } = useTranslation();

    return (
        <CellContainer>
            <div className="flex flex-row justify-between items-center gap-[16px]">
                <img src="/images/coins/rocket_coin_back_100x100.png" alt="" width={48} height={48} />
                <div className="w-[261px] flex flex-col gap-[15px]">
                    <div className="text-[14px] font-[600] leading-[17.07px]">{t('friendsAlertTitle')}</div>
                    <div className="">
                        <ul className="list-disc pl-5">
                            {[...Array(4)].map((_, index) => (
                                <li key={index} className="text-[11px] font-[500] leading-[13.41px]">
                                    {t(`friendsAlertContent_${index + 1}`)}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </CellContainer>
    );
};

export default InviteInfo;
