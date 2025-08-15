import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { IGameCard } from "@/types/game"

const GameCard = ({ name, img, link }: IGameCard) => {
    const { t } = useTranslation();

    return (
        <div className="w-full h-[200px] min-h-[200px] bg-center bg-cover rounded-[30px]"
            style={{ backgroundImage: `url(${img})` }}
        >
            <div className="w-full h-full bg-[linear-gradient(90deg,_rgba(0,_0,_0,_0)_22.5%,_rgba(0,_0,_0,_0.7)_99.57%)] rounded-[30px] pt-8 px-4 pb-4 text-right">
                <div className="flex flex-col justify-between items-end h-full">
                    <p className="font-semibold text-[25px] text-white">{name}</p>
                    <Link
                        to={link}
                        className="py-4 px-6 bg-[#F2F3F4] rounded-[30px] text-sm leading-[14px] font-semibold flex items-center gap-2"
                    >
                        {t('Playnow')}
                        <img className="w-[14px] h-[14px]" src="./images/emoji/arrow-right.png" alt="right arrow" />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default GameCard;