import { FC, useEffect, useState } from 'react';
import { Skeleton } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import Cell from '@components/Cell/Cell';
import CellContainer from '@components/CellContainer/CellContainer';
import EmojiRectangle from '@components/EmojiRectangle/EmojiRectangle';
import Img from '@components/Img/Img';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import { fetchData } from '@utils/api';

const Statistics: FC = ({}) => {
    const [fields, setFields] = useState<any>(null);
    const [fieldsLoading, setFieldsLoading] = useState(false);

    const { t } = useTranslation();

    useEffect(() => {
        fetch().then();
    }, []);

    const fetch = async () => {
        setFieldsLoading(true);

        const response = await fetchData('/statistics/get');

        if (response.error) {
            return;
        }

        setFields(response.result);
        setFieldsLoading(false);
    };

    return (
        <Panel>
            <TelegramBackButton />

            <Placeholder title={t('statisticsTitle')} />

            <Spacing size={32} />

            <CellContainer>
                {fieldsLoading && (
                    <>
                        <Skeleton
                            style={{
                                width: '100%',
                                height: 48,
                                borderRadius: 16
                            }}
                        />
                        <Skeleton
                            style={{
                                width: '100%',
                                height: 48,
                                borderRadius: 16,
                                marginTop: 16
                            }}
                        />
                        <Skeleton
                            style={{
                                width: '100%',
                                height: 48,
                                borderRadius: 16,
                                marginTop: 16
                            }}
                        />
                    </>
                )}

                {!fieldsLoading &&
                    fields !== null &&
                    fields.map((field: any, index: number) => (
                        <Cell
                            key={index}
                            title={field.value}
                            before={
                                <EmojiRectangle>
                                    <Img src={`/images/emoji/${field.emoji}.png`} />
                                </EmojiRectangle>
                            }
                        >
                            {t(field.localeId)}
                        </Cell>
                    ))}
            </CellContainer>
        </Panel>
    );
};

export default Statistics;
