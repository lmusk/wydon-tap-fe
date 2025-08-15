import { FC, useEffect, useState } from 'react';
import { Button, Input } from '@nextui-org/react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ROUTE_TEAM } from '@/routes';
import { getRocketSelector, getTeamSelector } from '@/store/app.selectors';
import { appActions } from '@/store/app.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import tg from '@/telegram';
import BottomLayout from '@components/BottomLayout/BottomLayout';
import Div from '@components/Div/Div';
import Panel from '@components/Panel/Panel';
import Placeholder from '@components/Placeholder/Placeholder';
import Spacing from '@components/Spacing/Spacing';
import TelegramBackButton from '@components/TelegramBackButton/TelegramBackButton';
import UploadPhoto from '@components/UploadPhoto/UploadPhoto';
import { fetchDataAxios } from '@utils/api';
import { teamFormChange } from '@utils/inputValidator';

const TeamSettings: FC = () => {
    const [file, setFile] = useState<any>(null);
    const [nameInput, setNameInput] = useState('');
    const [linkInput, setLinkInput] = useState('');

    const { t } = useTranslation();
    const navigate = useNavigate();

    const dispatch = useAppDispatch();
    const rocket = useAppSelector(getRocketSelector);
    const team = useAppSelector(getTeamSelector);

    const initTeamSettings = () => {
        if (team === 'no' || !team) {
            return;
        }

        setNameInput(team.name);
        setLinkInput(team.link ?? '');
    };

    useEffect(() => {
        initTeamSettings();
        // eslint-disable-next-line
    }, []);

    const update = async () => {
        if (nameInput.length < 2) {
            tg.showAlert(t('teamCreateMinimumLengthError'));
            return;
        }

        const linkRegex = /^(?:https?:\/\/)?(?:\w+\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/\S*)?$/;

        if (!linkRegex.test(linkInput) && linkInput.length > 0) {
            tg.showAlert(t('teamCreateInvalidLinkError'));
            return;
        }

        if (rocket === null) {
            return;
        }

        if (linkInput.length > 0 && rocket < 1) {
            tg.showAlert(t('teamCreateNotEnoughROCKETError'));
            return;
        }

        const result = await fetchDataAxios('/team/update', {
            file,
            teamName: nameInput,
            link: linkInput || null
        });

        if (result.error) {
            console.error(result.error);
            tg.showAlert('Server error, try again');
            return;
        }

        dispatch(appActions.setTeam(result.result));
        navigate(ROUTE_TEAM);
    };

    return (
        <Panel>
            <TelegramBackButton />

            <Placeholder title={t('teamSettingsTitle')} />

            <Spacing size={50} />
            <UploadPhoto onUpload={(file) => setFile(file)} />
            <Spacing size={24} />

            <Input
                isRequired
                size="sm"
                label={t('teamCreateNameInput')}
                value={nameInput}
                onChange={(event) => teamFormChange('name', event, setNameInput)}
            />

            <Spacing />

            <Input
                size="sm"
                label={t('teamCreateLinkInput')}
                value={linkInput}
                onChange={(event) => teamFormChange('link', event, setLinkInput)}
            />
            <Spacing size={8} />
            <p className="text-14-medium text-gray">{t('teamCreateLinkInputDescription')}</p>

            <BottomLayout>
                <Div>
                    <Button color="primary" onClick={update} fullWidth>
                        {t('teamSettingsSaveButton')}
                    </Button>
                </Div>
                <Spacing />
            </BottomLayout>
        </Panel>
    );
};

export default TeamSettings;
