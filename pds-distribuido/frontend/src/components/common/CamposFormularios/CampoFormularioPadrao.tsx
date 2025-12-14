'use client';

import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

import { ReactNode } from 'react';
import { Control, FieldValues, Path } from 'react-hook-form';

interface CampoFormularioPadraoProps<T extends FieldValues> {
    control: Control<T>;
    field: Path<T>;
    placeholder: string;
    type?: string;
    label?: string | ReactNode;
    rightIcon?: ReactNode;
    leftIcon?: ReactNode;
    className?: string;
    carregando?: boolean;
}

export default function CampoFormularioPadrao<T extends FieldValues>({
    control,
    field,
    placeholder,
    type = 'text',
    label,
    rightIcon,
    leftIcon,
    className,
    carregando = false,
}: CampoFormularioPadraoProps<T>) {
    return (
        <FormField
            control={control}
            name={field}
            render={({ field }) => (
                <FormItem>
                    {label && (
                        <FormLabel className="data-[error=true]:text-primary text-sm font-medium">
                            {label}
                        </FormLabel>
                    )}

                    <FormControl>
                        <div className="relative flex items-center">
                            {leftIcon && (
                                <span className="absolute left-3 text-muted-foreground">
                                    {leftIcon}
                                </span>
                            )}

                            <Input
                                {...field}
                                type={type}
                                placeholder={placeholder}
                                className={cn(
                                    'px-4 py-5 focus-visible:outline-none focus-visible:ring-0',
                                    rightIcon && 'pr-10',
                                    leftIcon && 'pl-10',
                                    className,
                                )}
                                disabled={carregando}
                            />

                            {rightIcon && (
                                <span className="absolute right-3 cursor-pointer">
                                    {rightIcon}
                                </span>
                            )}
                        </div>
                    </FormControl>

                    <FormMessage className="text-[12px] text-red-700" />
                </FormItem>
            )}
        />
    );
}
