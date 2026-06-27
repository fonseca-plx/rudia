import { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { ApiError } from '@/api/ApiError';

export type ApiValidationErrors = Record<string, string[]>;

export function handlerFormErrors<T extends FieldValues>(
    error: unknown,
    form: UseFormReturn<T>,
): boolean {
    if (!(error instanceof ApiError)) {
        return false;
    }

    if (error.status !== 400) {
        return false;
    }

    const errors = error.data as ApiValidationErrors;

    Object.entries(errors).forEach(([field, messages]) => {
        form.setError(field as Path<T>, {
            type: 'server',
            message: messages[0],
        });
    });

    return true;
}
