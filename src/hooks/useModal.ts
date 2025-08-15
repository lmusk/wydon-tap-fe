import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getActiveModalParamsSelector, getActiveModalSelector, getmodalState } from '@/store/ui.selectors';
import { uiActions } from '@/store/ui.slice';

const useModal = () => {
    const dispatch = useAppDispatch();

    const activeModal = useAppSelector(getActiveModalSelector);
    const activeModalParams = useAppSelector(getActiveModalParamsSelector);
    const modalState = useAppSelector(getmodalState);

    const setActiveModal = (modalId: string | null, params?: string | number | object) => {
        dispatch(uiActions.setActiveModal(modalId));

        if (params) {
            dispatch(uiActions.setActiveModalParams(params));
        }

        if (!params) {
            dispatch(uiActions.setActiveModalParams(null));
        }
    };

    const setModalState = (state: null | number) => {
        dispatch(uiActions.setModalSate(state));
    }

    return { activeModal, setActiveModal, activeModalParams, modalState, setModalState };
};

export default useModal;
