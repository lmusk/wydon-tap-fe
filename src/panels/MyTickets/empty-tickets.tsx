import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/Button';
import { useTranslation } from 'react-i18next';

// -----------------------------------------------------------------------------

type IProps = {
    status?: string;
};

const EmptyFlashes: FC<IProps> = ({ status }) => {
    const { t } = useTranslation();

    const navigate = useNavigate();

    return (
        <div className="w-[296px] h-full flex flex-col justify-between items-center">
            <div className="w-full h-full">
                {/* <div className="w-[291px] h-[80px] font-montserrat text-[13px] font-medium leading-[15.85px] text-center text-[#25262680]">
                    <div>We currently don’t have any active Flashes, but don’t miss out!</div>
                    <br />
                    <div>Make sure to mine WPTS and discounts by getting back into the game.</div>
                </div> */}
                <img src="/images/flashes/bg_empty.png" alt="We don't have any Flashes" className="w-full h-auto" />
                <div className="w-[291px] h-[32px] mt-10 font-montserrat text-[13px] font-medium leading-[15.85px] text-center text-[#25262680]">
                    <div>{t(`There are no ${status} tickets present yet.`)}</div>
                </div>
            </div>
            <Button
                className="w-[296px] h-[45px] mt-10 flex flex-row justify-center items-center"
                onClick={() => {
                    navigate('/');
                }}
            >
                <span className={'font-medium leading-[21.94px] text-lg text-white text-center'}>
                    {t('backToGame')}
                </span>
            </Button>
        </div>
    );
};

export default EmptyFlashes;
