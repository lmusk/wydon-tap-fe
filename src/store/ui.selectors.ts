import { RootState } from './store';

const getScreenPopupSelector = (s: RootState) => s.ui.screenPopup;
const getActiveModalSelector = (s: RootState) => s.ui.activeModal;
const getActiveModalParamsSelector = (s: RootState) => s.ui.activeModalParams;
const getmodalState = (s: RootState) => s.ui.modalState;

export { getActiveModalParamsSelector, getActiveModalSelector, getScreenPopupSelector, getmodalState };
