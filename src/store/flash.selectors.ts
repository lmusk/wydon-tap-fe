import { RootState } from './store';

const getActiveFlash = (s: RootState) => s.flash.activeFlash;
const getBuyTicketCount = (s: RootState) => s.flash.buyTicketCount;
const getHasBadge = (s: RootState) => s.flash.hasBadge;
const getCheckout = (s: RootState) => s.flash.checkout;

export { getActiveFlash, getBuyTicketCount, getCheckout, getHasBadge };
