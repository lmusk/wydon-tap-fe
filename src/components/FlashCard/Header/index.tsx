import { FC } from 'react';
import clsx from 'clsx';
import ProgressBar from '@/components/ProgressBar';
import StatusIndicator from '@/components/StatusIndicator';
import HeaderTimer from './HeaderTimer';
import { IFlashItem } from '../../../types/flash';
import { useTranslation } from 'react-i18next';

type IProps = {
    data: IFlashItem;
};

export const Header: FC<IProps> = ({ data }) => {
    const { t } = useTranslation();
    const fixedJson = data.imgs.replace(/'/g, '"');
    const parsedArray = JSON.parse(fixedJson);
    const img = parsedArray[0];

    return (
        <div
            className={clsx(
                'w-full h-[200px] overflow-hidden flex flex-col items-center justify-between p-4 relative',
                'bg-cover bg-center bg-no-repeat'
            )}
            style={{
                backgroundImage: `url(${img})`
            }}
        >
            {data.openstatus === 'end' && (
                <div
                    className="h-[200px] absolute inset-0 opacity-100 filter grayscale bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${img})`
                    }}
                />
            )}
            <div className={'flex flex-row justify-between items-center w-full z-10'}>
                {new Date().valueOf() / 1000 > data.startdate ? (
                    <StatusIndicator
                        data={data}
                        className={
                            'flex flex-row items-center gap-2 rounded-xl h-[20px] px-2 bg-[#FFFFFFB2] backdrop-blur-[10px]'
                        }
                    />
                ) : (
                    <div />
                )}
                {data.type == 'SuperFlash' && (
                    <div className="text-nowrap bg-[#eee03c] border border-[#FFEA00] text-[#1B1926] rounded-[10px] w-[87px] h-[20px] text-[10px] flex items-center justify-center font-semibold">
                        <img
                            style={{ width: '10px', height: '10px' }}
                            src="/images/flashes/bg_empty.png"
                            alt="We don't have any Flashes"
                        ></img>
                        Super Flash
                    </div>
                )}
                <div className={'flex flex-row items-center gap-2 rounded-xl h-[20px] px-2 bg-[#FFFFFF9C] text-xs'}>
                    <ProgressBar className={'w-[60px] '} progress={1 - data.unsold / data.ticknum} includeLabel />
                    <span>{t('sold')}</span>
                </div>
            </div>
            <HeaderTimer data={data} />
        </div>
    );
};
