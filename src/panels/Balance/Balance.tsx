import { FC } from 'react';
import { getWptsSelector } from '@/store/app.selectors';
import { useAppSelector } from '@/store/hooks';
import BottomLayout from '@components/BottomLayout/BottomLayout';
import Div from '@components/Div/Div';
import Img from '@components/Img/Img';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { formatNumberWithSpaces } from '@utils/mathUtils';
import './Balance.css';

const Balance: FC = () => {
    const wpts = useAppSelector(getWptsSelector);
    return (
        <Panel>
            <TelegramBackButton />

            <Placeholder title="Your WPTS" />

            <Img className="Balance--watch-image" radius={0} src="/images/gold.png" />

            <BottomLayout>
                <div className="Balance--bottom-panel">
                    <Div>
                        <div className="Balance--bottom-panel--content">
                            <h1>{`${formatNumberWithSpaces(wpts ?? 0)} WPTS`}</h1>
                            <Img src="/images/coins/wydon.png" />
                        </div>
                    </Div>
                </div>
            </BottomLayout>
        </Panel>
    );
};

export default Balance;
