import { CSSProperties, FC } from 'react';
import { IFlashItem } from '@/types/flash';
import { useTranslation } from 'react-i18next';

interface WinningSectionProps {
    className?: string;
    data: IFlashItem;
}

interface WinnerStyleProps {
    icon_bgColor: string;
    bgColor: string;
    border?: CSSProperties;
}

const WinningSection: FC<WinningSectionProps> = ({ className, data }) => {
    const { t } = useTranslation();
    const prize = data.winner_tickets ? data.winner_tickets?.split(',') : '';
    const winnerPrize = (index: number) => {
        if (index === 0) return prize[1]?.replace(`${data.flash_id}-`, '');
        else if (index === 1) return prize[0]?.replace(`${data.flash_id}-`, '');
        else return prize[2]?.replace(`${data.flash_id}-`, '');
    };

    const WinnerStyle: WinnerStyleProps[] = [
        {
            icon_bgColor:
                'linear-gradient(297.12deg, #D1D1D1 18.3%, #FFFFFF 30.33%, #C2C2C2 78.69%, #EBEBEB 87.02%, #B1B1B1 97.27%)',
            bgColor: '#797979'
        },
        {
            icon_bgColor:
                'linear-gradient(297.12deg, #D2AC36 18.3%, #FBE458 30.33%, #C79D2D 78.69%, #E6C847 87.02%, #A87313 97.27%)',
            bgColor: '#766853',
            border: {
                border: '1px solid rgb(210 172 54)'
            }
        },
        {
            icon_bgColor:
                'linear-gradient(297.12deg, #D39A9A 18.3%, #FAC8B6 30.33%, #C78B8B 78.69%, #ECBFBF 87.02%, #B07F7F 97.27%)',
            bgColor: '#71605F'
        }
    ];

    return (
        <div className={`w-full !py-0 flex mt-5 flex-row justify-center ${className}`}>
            <div className="py-[5px] flex flex-col gap-[10px]">
                <div className="text-sm font-normal leading-[9.75px] text-center mt-2">{t('winningTickets')}</div>
                <div className="flex flex-row justify-between items-center gap-[3px]">
                    {WinnerStyle.map((item, index) => (
                        <div
                            key={index}
                            className="w-full flex flex-col items-center p-[7px] gap-[2px] border border-solid rounded-[10px] min-w-20"
                            style={{
                                backgroundColor: item.bgColor,
                                ...item.border
                            }}
                        >
                            <div className="w-[10px] h-[10px] rounded-full" style={{ background: item.icon_bgColor }} />
                            <div className="text-[10px] font-[600] text-white text-center">{winnerPrize(index)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WinningSection;
