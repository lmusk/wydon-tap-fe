import { FC, useState } from 'react';
import { Skeleton } from '@nextui-org/react';
import Spacing from '@/components/Spacing/Spacing';
import CellContainer from '@components/CellContainer/CellContainer';
import Img from '@components/Img/Img';
import '../Leaderboard.css';
import { t } from 'i18next';

// -----------------------------------------------------------------------------

interface Props {
    fieldsLoading: boolean;
    winners: any;
}

const WeeklyticketRanking: FC<Props> = ({ fieldsLoading, winners }) => {
    const [isShowMore, setIsShowMore] = useState<boolean>(false);

    return (
        <>
            <div className="text-[17px] font-[500] leading-[20.72px] text-center">
                <p>{t('monthlyTicketRank')}</p>
            </div>

            <Spacing size={18} />

            {!fieldsLoading && winners !== null ? (
                <>
                    <div className="Podium-container">
                        <div className="Podium-friends-second">
                            <div className="Podium-friends-second-logo">
                                <Img src="/images/emoji/lead2.png" />
                            </div>
                            <Spacing size={25} />

                            <div className="Podium-friends-second-position">
                                <p>2°</p>
                            </div>
                            <div className="Podium-friends-second-username break-words w-[85px] text-center">
                                <p>{winners[1].username}</p>
                            </div>
                            <div className="Podium-friends-second-value">
                                <p className='text-ellipsis whitespace-nowrap overflow-hidden'>{`${winners[1].count} ${t('tickets')}`}</p>
                            </div>
                        </div>
                        <div className="Podium-friends-first">
                            <div className="Podium-friends-first-logo">
                                <Img src="/images/emoji/lead1.png" />
                            </div>
                            <Spacing size={25} />
                            <div className="Podium-friends-first-position">
                                <p>1°</p>
                            </div>
                            <div className="Podium-friends-first-username break-words w-[85px] text-center">
                                <p className='text-ellipsis whitespace-nowrap overflow-hidden'>{winners[0].username}</p>
                            </div>
                            <div className="Podium-friends-first-value">
                                <p>{`${winners[0].count} ${t('tickets')}`}</p>
                            </div>
                        </div>
                        <div className="Podium-friends-third">
                            <div className="Podium-friends-third-logo">
                                <Img src="/images/emoji/lead3.png" />
                            </div>
                            <Spacing size={25} />
                            <div className="Podium-friends-third-position">
                                <p className='text-ellipsis whitespace-nowrap overflow-hidden'>3°</p>
                            </div>
                            <div className="Podium-friends-third-username break-words w-[85px] text-center">
                                <p>{winners[2].username}</p>
                            </div>
                            <div className="Podium-friends-third-value">
                                <p>{`${winners[2].count} ${t('tickets')}`}</p>
                            </div>
                        </div>
                    </div>
                    <CellContainer padding="36px 20px">
                        <div className="flex flex-col gap-[10px]">
                            {winners.map((item: any, index: number) => {
                                if (index < 3 || index >= (isShowMore ? 20 : 10)) return null;
                                else
                                    return (
                                        <div
                                            key={index}
                                            className="flex flex-row justify-between items-center text-[10px] text-[#141414] font-[500] leading-[12.19px]"
                                        >
                                            <div className="flex flex-row items-center gap-[10px] text-[13px] font-[700] leading-[15.73px]">
                                                <img
                                                    src="/images/emoji/users.png"
                                                    alt=""
                                                    className="w-[40px] h-[40px] rounded-full"
                                                />
                                                <p />
                                                <p>{index + 1}°</p>
                                                <p>{item.username}</p>
                                            </div>
                                            <p>{`${item.count} ${t('tickets')}`}</p>
                                        </div>
                                    );
                            })}
                        </div>
                        {winners && winners.length > 3 ? (
                            <>
                                {!isShowMore ? (
                                    <div
                                        className="Leaderboard-show-more"
                                        onClick={() => {
                                            setIsShowMore(true);
                                        }}
                                    >
                                        <Img src="/images/emoji/arrow_down.png" />
                                    </div>
                                ) : (
                                    <div
                                        className="Leaderboard-show-more"
                                        onClick={() => {
                                            setIsShowMore(false);
                                        }}
                                    >
                                        <Img src="/images/emoji/arrow_down.png" className="rotate-180" />
                                    </div>
                                )}
                            </>
                        ) : null}
                    </CellContainer>
                </>
            ) : null}
            {fieldsLoading && (
                <div className="flex flex-col gap-2">
                    {[...Array(3)].map((_, index) => (
                        <Skeleton key={index} className="w-full h-[48px] rounded-[16px]" />
                    ))}
                </div>
            )}
        </>
    );
};

export default WeeklyticketRanking;
