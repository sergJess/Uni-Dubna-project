import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import styles from './ConferencePage.module.css';
import { type ConferenceFormData, conferenceSchema, type Participant } from './schema.ts';

export function ConferencePage() {
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [submittedData, setSubmittedData] = useState<ConferenceFormData | null>(null);
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ConferenceFormData>({
        resolver: zodResolver(conferenceSchema),
        defaultValues: {
            fullName: '',
            phone: '+7',
            email: '',
            section: 'информатика',
            birthDate: '',
            hasReport: false,
            reportTopic: '',
        },
    });

    const hasReport = watch('hasReport');

    const fetchParticipants = useCallback(async () => {
        try {
            const res = await fetch('/api/conference.php');
            const data = await res.json();
            if (data.participants) {
                setParticipants(data.participants);
            }
        } catch {
            setServerError('Не удалось загрузить список участников');
        }
    }, []);

    useEffect(() => {
        fetchParticipants();
    }, [fetchParticipants]);

    const onSubmit = async (values: ConferenceFormData) => {
        setServerError(null);
        try {
            const res = await fetch('/api/conference.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            });
            const result = await res.json();

            if (!res.ok) {
                setServerError(result.error || 'Ошибка при сохранении');
                return;
            }

            setSubmittedData(values);
            reset();
            await fetchParticipants(); // Асинхронно обновляем таблицу (+20 баллов)
        } catch {
            setServerError('Ошибка соединения с сервером');
        }
    };

    return (
        <div className={styles.page}>
            <section className={styles.card}>
                <h1 className={styles.title}>Регистрация участников конференции</h1>

                <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
                    <div className={styles.grid}>
                        <div className={styles.field}>
                            <label htmlFor="fullName" className={styles.label}>
                                ФИО полностью *
                            </label>
                            <input
                                id="fullName"
                                type="text"
                                placeholder="Иванов Иван Иванович"
                                className={styles.input}
                                {...register('fullName')}
                            />
                            {errors.fullName && <span className={styles.error}>{errors.fullName.message}</span>}
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="phone" className={styles.label}>
                                Контактный телефон *
                            </label>
                            <input
                                id="phone"
                                type="tel"
                                placeholder="+79991234567"
                                className={styles.input}
                                {...register('phone')}
                            />
                            {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="email" className={styles.label}>
                                Электронная почта *
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="ivanov@example.ru"
                                className={styles.input}
                                {...register('email')}
                            />
                            {errors.email && <span className={styles.error}>{errors.email.message}</span>}
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="section" className={styles.label}>
                                Секция конференции *
                            </label>
                            <select id="section" className={styles.input} {...register('section')}>
                                <option value="математика">Математика</option>
                                <option value="физика">Физика</option>
                                <option value="информатика">Информатика</option>
                            </select>
                            {errors.section && <span className={styles.error}>{errors.section.message}</span>}
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="birthDate" className={styles.label}>
                                Дата рождения
                            </label>
                            <input id="birthDate" type="date" className={styles.input} {...register('birthDate')} />
                        </div>

                        <div className={styles.checkboxField}>
                            <label className={styles.checkboxLabel}>
                                <input type="checkbox" className={styles.checkbox} {...register('hasReport')} />
                                <span>Участие с докладом</span>
                            </label>
                        </div>
                    </div>

                    {hasReport && (
                        <div className={styles.field}>
                            <label htmlFor="reportTopic" className={styles.label}>
                                Тема доклада *
                            </label>
                            <input
                                id="reportTopic"
                                type="text"
                                placeholder="Введите название вашего доклада"
                                className={styles.input}
                                {...register('reportTopic')}
                            />
                            {errors.reportTopic && (
                                <span className={styles.error}>{errors.reportTopic.message}</span>
                            )}
                        </div>
                    )}

                    {serverError && <p className={styles.serverError}>{serverError}</p>}

                    <button type="submit" disabled={isSubmitting} className={styles.button}>
                        {isSubmitting ? 'Отправка...' : 'Отправить'}
                    </button>
                </form>
            </section>

            {submittedData && (
                <section className={`${styles.card} ${styles.summaryCard}`}>
                    <h2 className={styles.subtitle}>Ваша заявка успешно принята!</h2>
                    <dl className={styles.summaryList}>
                        <div>
                            <dt>ФИО:</dt>
                            <dd>{submittedData.fullName}</dd>
                        </div>
                        <div>
                            <dt>Телефон:</dt>
                            <dd>{submittedData.phone}</dd>
                        </div>
                        <div>
                            <dt>Email:</dt>
                            <dd>{submittedData.email}</dd>
                        </div>
                        <div>
                            <dt>Секция:</dt>
                            <dd>{submittedData.section}</dd>
                        </div>
                        <div>
                            <dt>Дата рождения:</dt>
                            <dd>{submittedData.birthDate || 'Не указана'}</dd>
                        </div>
                        <div>
                            <dt>Доклад:</dt>
                            <dd>{submittedData.hasReport ? `Да (${submittedData.reportTopic})` : 'Без доклада'}</dd>
                        </div>
                    </dl>
                </section>
            )}

            <section className={styles.card}>
                <h2 className={styles.subtitle}>Зарегистрированные участники ({participants.length})</h2>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>ФИО</th>
                                <th>Телефон</th>
                                <th>Email</th>
                                <th>Секция</th>
                                <th>Дата рождения</th>
                                <th>Доклад</th>
                            </tr>
                        </thead>
                        <tbody>
                            {participants.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className={styles.empty}>
                                        Пока нет зарегистрированных участников
                                    </td>
                                </tr>
                            ) : (
                                participants.map((p) => (
                                    <tr key={p.id}>
                                        <td>{p.full_name}</td>
                                        <td>{p.phone}</td>
                                        <td>{p.email}</td>
                                        <td>{p.section}</td>
                                        <td>{p.birth_date || '—'}</td>
                                        <td>{p.has_report ? p.report_topic : 'Нет'}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
