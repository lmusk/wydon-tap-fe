import { Radio, RadioProps, cn } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import Img from '@/components/Img/Img';
import { formatDecimal } from '@/utils/formatTypes';

interface CustomRadioProps extends RadioProps {
    title: string;
    nativePrice: string;
    usdPrice: number | string;
    img: string;
    coming?: boolean;
}

export const CustomRadio = (props: CustomRadioProps) => {
    const { children, title, nativePrice, usdPrice, img, coming, disabled, ...otherProps } = props;
    const {t} = useTranslation();
    return (
        <Radio
            {...otherProps}
            disabled={disabled}
            classNames={{
                base: cn(
                    'inline-flex m-0 bg-content1 hover:bg-content2 items-center justify-between',
                    'flex-row-reverse w-full cursor-pointer rounded-full gap-4 p-4 border-2 border-transparent',
                    'data-[selected=true]:border-primary data-[selected=true]:bg-white !max-w-full'
                ),
                labelWrapper: 'w-full'
            }}
        >
            <div className="flex flex-row items-center justify-between w-full ">
                <div className="flex flex-row items-center gap-2">
                    <Img className="w-10 h-10" src={img} alt={title} />
                    <span className="text-sm opacity-50">{title}</span>
                </div>

                <div className="flex flex-col">
                    {nativePrice && nativePrice !== '' ? (
                        <span className="text-right">
                            {nativePrice} {title}
                        </span>
                    ) : (
                        coming && (
                            <span style={{ color: '#25262680', fontWeight: '600', fontSize: '16px' }}>{t('comingSoon')}</span>
                        )
                    )}
                    {usdPrice && usdPrice !== '' && (
                        <span className="text-sm opacity-50 text-right">$ {formatDecimal(Number(usdPrice))}</span>
                    )}
                </div>
            </div>
        </Radio>
    );
};
