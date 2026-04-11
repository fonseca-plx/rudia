import { z } from 'zod';

const usernameRegex = /^(?=(?:.*[A-Za-z]){3,})[A-Za-z0-9_]+$/;
const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%&*_+.-])(?!.*\s).+$/;

export const LoginSchema = z.object({
    email: z
        .string()
        .trim()
        .nonempty('Informe o seu E-mail para acessar a conta.'),
    password: z
        .string()
        .trim()
        .nonempty('Informe sua Senha para acessar a conta.'),
});

export type LoginDTO = z.infer<typeof LoginSchema>;

export const RegistroRudieroSchema = z
    .object({
        username: z
            .string()
            .trim()
            .nonempty('O Username é obrigatório.')
            .min(6, 'O Username está muito curto. Use no mínimo 6 caracteres.')
            .max(
                150,
                'O Username está muito longo. Use no máximo 150 caracteres.',
            )
            .refine(
                (v) => usernameRegex.test(v),
                'O Username deve ter pelo menos 3 letras, e pode conter apenas letras e números (sem espaços ou caracteres especiais).',
            ),

        email: z.string().trim().nonempty('O E-mail é obrigatório.').email({
            pattern: z.regexes.html5Email,
            message:
                'O formato do E-mail digitado é inválido. Ex: nome@dominio.com',
        }),

        nome: z
            .string()
            .trim()
            .nonempty('O Nome Completo é obrigatório.')
            .refine(
                (fullName) => fullName.trim().split(' ').length >= 2,
                'Informe seu Nome e Sobrenome.',
            )
            .refine(
                (fullName) => /^[A-Za-zÀ-ú ]+$/.test(fullName),
                'O Nome Completo deve conter apenas letras e espaços.',
            ),

        password: z
            .string()
            .nonempty('A Senha é obrigatória.')
            .min(8, 'A Senha está muito curta. Use no mínimo 8 caracteres.')
            .max(120, 'A Senha está muito longa. Use no máximo 120 caracteres.')
            .refine(
                (v) => passwordRegex.test(v),
                'A Senha é fraca e/ou possui caracteres inválidos.',
            ),

        password_confirm: z
            .string()
            .nonempty('Confirme a senha digitando-a novamente.'),
    })
    .refine((data) => data.password === data.password_confirm, {
        message: 'As Senhas digitadas não coincidem. Verifique a confirmação.',
        path: ['password_confirm'],
    });

export type RegistroRudieroDTO = z.infer<typeof RegistroRudieroSchema>;
