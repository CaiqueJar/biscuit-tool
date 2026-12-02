import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const variantes = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    tint: 'btn-tint',
};

type ButtonProps = ComponentProps<'button'> & {
    variant?: keyof typeof variantes;
};

export function Button({
    variant = 'primary',
    type = 'button',
    className,
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={cn('btn', variantes[variant], className)}
            {...props}
        />
    )
}
