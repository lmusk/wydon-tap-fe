import { FC } from 'react';
import Card from '@components/Card/Card';
import EmojiRectangle from '@components/EmojiRectangle/EmojiRectangle';
import IconText from '@components/IconText/IconText';
import Img from '@components/Img/Img';
import Spacing from '@components/Spacing/Spacing';
import { formatNumberWithSpaces } from '@utils/mathUtils';
import './BoostCard.css';
import { t } from 'i18next';

interface BoostCardProps {
    boost: any;
    onClick?: any;
}

const BoostCard: FC<BoostCardProps> = ({ boost, onClick }) => {
    return (
        <Card onClick={onClick}>
            <div className="Boosts--card--content">
                <p>{t(boost.name)}</p>

                <Spacing />

                <EmojiRectangle size={71}>
                    <Img src={`/images/svg/${boost.emoji}.svg`} />
                </EmojiRectangle>

                <Spacing />

                {boost['id'] !== 'tapbot' && (
                    <div className="Boosts--card-footer">
                        {boost['updateCost'] !== -1 && (
                            <IconText
                                size="medium1"
                                imgPath="/images/coins/rocket_coin_back_36x36.png"
                                text={`${formatNumberWithSpaces(boost['updateCost'])}`}
                            />
                        )}

                        <p className="Boosts--card-footer--level">{boost['level']} lvl</p>
                    </div>
                )}
                {/* {boost["id"] === "tapbot" && (
          <div className="Boosts--card-footer">
            <p className="Boosts--card-footer--coming-soon">They are fixing me!</p>
          </div>
        )} */}
            </div>
        </Card>
    );
};

export default BoostCard;
