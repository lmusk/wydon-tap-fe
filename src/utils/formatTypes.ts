export const formatNumberWithSpaces = (value: number): string => {
    return Number(value)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

export const formatNumberWithfixed = (value: number): string => {
    return Number(value).toFixed(2).toString();
};

export const formatDateString = (date: number): string => {
    const formattedDate = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
    return formattedDate;
};

export const formatTimeLeftString = (seconds: number): string => {
    const totalSeconds = Math.max(0, seconds);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(secs).padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
};

export const formatDecimal = (value: number) => {
    if (typeof value !== 'number') {
        return '0';
    }

    const valueStr = value.toString();
    const decimalIndex = valueStr.indexOf('.');

    if (decimalIndex !== -1) {
        const decimalPlaces = valueStr.length - decimalIndex - 1;

        if (decimalPlaces >= 3) {
            return value.toFixed(3);
        }
    }

    return value.toFixed(2);
};

export const formatDate = (date: Date) => {
    const day = date.toLocaleString('en-US', { day: '2-digit' });
    const month = date.toLocaleString('en-US', { month: 'short' });

    const formattedDate = `${day} ${month}`;
    return formattedDate;
};

export function formatNumber(num: number) {
    if (num === null || num === undefined) return '0';

    const absNum = Math.abs(num);
    if (absNum < 1000) return num.toString();

    const units = ['K', 'M', 'B', 'T'];
    const unitIndex = Math.floor(Math.log10(absNum) / 3) - 1;
    const unit = units[unitIndex];

    const formattedNum = (num / Math.pow(1000, unitIndex + 1)).toFixed(1);
    return `${formattedNum}${unit}`;
}