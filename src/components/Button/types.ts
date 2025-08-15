export type ButtonVariant = 'primary' | 'secondary' | 'warning' | 'error';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    children: React.ReactNode;
    isLoading?: boolean;
    disabled?: boolean;
    size?: 'small' | 'medium' | 'large';
    fullWidth?: boolean;
}
