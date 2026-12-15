import { z } from 'zod';

export const conferenceSchema = z
    .object({
        fullName: z
            .string()
            .trim()
            .min(1, 'Введите ФИО полностью')
            .regex(
                /^[А-ЯЁа-яё]+(?:-[А-ЯЁа-яё]+)?\s+[А-ЯЁа-яё]+\s+[А-ЯЁа-яё]+$/,
                'Укажите фамилию, имя и отчество полностью только русскими буквами',
            ),
        phone: z
            .string()
            .trim()
            .regex(/^\+7\d{10}$/, 'Телефон должен начинаться с +7 и содержать 11 цифр (например, +79991234567)'),
        email: z.string().trim().min(1, 'Введите email').email('Некорректный формат электронной почты'),
        section: z.enum(['математика', 'физика', 'информатика'], {
            message: 'Выберите секцию конференции',
        }),
        birthDate: z.string().optional(),
        hasReport: z.boolean(),
        reportTopic: z.string().trim().optional(),
    })
    .refine((data) => !data.hasReport || (data.reportTopic && data.reportTopic.length > 0), {
        message: 'Укажите тему вашего доклада',
        path: ['reportTopic'],
    });

export type ConferenceFormData = z.infer<typeof conferenceSchema>;

export interface Participant {
    id: number;
    full_name: string;
    phone: string;
    email: string;
    section: string;
    birth_date: string | null;
    has_report: number;
    report_topic: string | null;
}
