import { FC } from 'react';
import { IFlashItem } from '@/types/flash';

interface PrizeSectionProps {
    className?: string;
    data: IFlashItem;
}

const PrizeSection: FC<PrizeSectionProps> = ({ className, data }) => {
    const prize = data.winner_prize.split(',');
    return (
        <div className={`w-full h-[85px] relative flex flex-row justify-start items-end !pb-0 ${className}`}>
            {/* Left Panel */}
            <div className="w-1/2 h-[65px] flex flex-col justify-center items-center rounded-[15px] border-2 border-[#D1D1D1] bg-[#02020280] pr-[42.5px] backdrop-blur-[20px]">
                <span className="text-2xl font-black bg-gradient-to-r from-[#d1d1d1] via-[#ffffff] to-[#b1b1b1] bg-clip-text text-transparent">
                    {prize[1]}
                </span>
                <span className="text-xs bg-gradient-to-r from-[#d1d1d1] via-[#ffffff] to-[#b1b1b1] bg-clip-text text-transparent">
                    USDT
                </span>
            </div>

            {/* Middle Panel */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 z-10 w-[96px] h-[85px] flex flex-col justify-center items-center rounded-[15px] border-2 border-[#d2ac36] overflow-hidden bg-[linear-gradient(180deg,#8e8a76,#746a53)]">
                <span className="text-2xl font-black bg-gradient-to-r from-[#d2ac36] via-[#fbe458] to-[#ffb32a] bg-clip-text text-transparent">
                    {prize[0]}
                </span>
                <span className="text-xs bg-gradient-to-r from-[#ffc100] via-[#fbe458] to-[#ffae1a] bg-clip-text text-transparent">
                    USDT
                </span>
            </div>

            {/* Right Panel */}
            <div className="w-1/2 h-[65px] flex flex-col justify-center items-center rounded-[15px] border-2 border-[#D39A9A] pl-[42.5px] backdrop-blur-[20px] bg-gradient-to-r from-[rgba(58,42,42,0.8)] via-[rgba(83,66,59,0.8)] to-[rgba(31,23,23,0.8)]">
                <span className="text-2xl font-black bg-gradient-to-r from-[#d39a9a] via-[#fac8b6] to-[#b07f7f] bg-clip-text text-transparent">
                    {prize[2]}
                </span>
                <span className="text-xs bg-gradient-to-r from-[#d39a9a] via-[#fac8b6] to-[#b07f7f] bg-clip-text text-transparent">
                    USDT
                </span>
            </div>
        </div>
    );
};

export default PrizeSection;
