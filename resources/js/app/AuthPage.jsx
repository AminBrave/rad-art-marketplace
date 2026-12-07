import { useEffect, useState } from 'react';
import { httpClient } from '../shared/api';
import { useMutation } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../shared/auth';
import { useLanguage } from './LanguageContext';
import { RouteLoading } from './RoutingPages';
import { Button, Container, FormField, Heading, SelectField, Tabs, TabsList, TabsTrigger, Text, TextInput, TextLink } from '../shared/ui';

const defaultValues = { name: '', email: '', password: '', password_confirmation: '', role: 'artist' };
const homeFor = (role) => (role === 'admin' ? '/admin' : role === 'buyer' ? '/dashboard/buyer' : '/dashboard/artist');
const ltrField = { dir: 'ltr', className: 'text-start' };

export default function AuthPage({ initialMode = 'login' }) {
    const [mode, setMode] = useState(initialMode);
    const [formErrors, setFormErrors] = useState([]);
    const [message, setMessage] = useState('');
    const { user, status, setUser } = useAuth();
    const { t } = useLanguage();
    const location = useLocation();
    const navigate = useNavigate();
    const { register, control, handleSubmit, setError, clearErrors, formState: { errors } } = useForm({ defaultValues });
    const authenticate = useMutation({
        mutationKey: ['auth', 'authenticate'],
        mutationFn: ({ endpoint, payload }) => httpClient.post(endpoint, payload),
    });
    const registering = mode === 'register';

    useEffect(() => { setMode(initialMode); }, [initialMode]);

    const switchMode = (next) => {
        setMode(next);
        clearErrors();
        setFormErrors([]);
        setMessage('');
    };

    if (status === 'loading') return <RouteLoading label={t('در حال بررسی حساب کاربری…')} />;
    if (status === 'error') return <Text size="sm" color="danger" className="mx-auto max-w-xl px-6 py-16 text-center">{t('وضعیت حساب دریافت نشد. صفحه را دوباره بارگذاری کنید.')}</Text>;
    if (user) return <Navigate to={location.state?.from?.pathname ?? homeFor(user.role)} replace />;

    const onSubmit = handleSubmit(async (values) => {
        clearErrors();
        setFormErrors([]);
        setMessage('');
        try {
            const payload = registering ? values : { email: values.email, password: values.password };
            const { data } = await authenticate.mutateAsync({ endpoint: registering ? '/api/v1/auth/register' : '/api/v1/auth/login', payload });
            setUser(data.data);
            navigate(location.state?.from?.pathname ?? homeFor(data.data.role), { replace: true });
        } catch (error) {
            const response = error.response;
            if (response?.status === 422) {
                const { errors: serverErrors, message: serverMessage } = response.data;
                Object.entries(serverErrors ?? { form: [serverMessage] }).forEach(([field, messages]) => {
                    const translated = messages.map(t);
                    if (field in defaultValues) setError(field, { type: 'server', message: translated.join(' ') });
                    else setFormErrors(translated);
                });
                setMessage(t(serverMessage ?? 'لطفاً اطلاعات ورود را بررسی کنید.'));
            } else if (response?.status === 429) {
                setMessage(t('تعداد تلاش‌ها زیاد است. کمی بعد دوباره امتحان کنید.'));
            } else {
                setMessage(t('ورود یا ثبت‌نام انجام نشد. اتصال را بررسی و دوباره تلاش کنید.'));
            }
        }
    });

    return (
        <Container width="reading" className="py-12">
            <section className="grid gap-6 border-y border-ink bg-paper p-6 sm:p-9">
                <TextLink to="/" className="w-fit">{t('بازگشت به راد آرت')}</TextLink>
                <Heading as="h1" size="xl">{registering ? t('ساخت حساب کاربری') : t('ورود به حساب')}</Heading>

                <Tabs value={mode} onValueChange={switchMode}>
                    <TabsList className="w-full">
                        <TabsTrigger value="login">{t('ورود')}</TabsTrigger>
                        <TabsTrigger value="register">{t('ثبت‌نام')}</TabsTrigger>
                    </TabsList>
                </Tabs>

                <form onSubmit={onSubmit} className="grid gap-4">
                    {registering && (
                        <>
                            <FormField label={t('نوع حساب')}>
                                <Controller name="role" control={control} render={({ field }) => (
                                    <SelectField name={field.name} value={field.value} onChange={field.onChange}>
                                        <option value="buyer">{t('خریدار')}</option>
                                        <option value="artist">{t('هنرمند')}</option>
                                    </SelectField>
                                )} />
                            </FormField>
                            <FormField label={t('نام و نام خانوادگی')} required error={errors.name?.message}>
                                <TextInput {...register('name')} required maxLength={120} autoComplete="name" />
                            </FormField>
                        </>
                    )}
                    <FormField label={t('ایمیل')} required error={errors.email?.message}>
                        <TextInput type="email" {...register('email')} required autoComplete="email" {...ltrField} />
                    </FormField>
                    <FormField label={t('گذرواژه')} required error={errors.password?.message}>
                        <TextInput type="password" {...register('password')} required minLength={10} autoComplete={registering ? 'new-password' : 'current-password'} {...ltrField} />
                    </FormField>
                    {registering && (
                        <FormField label={t('تکرار گذرواژه')} required error={errors.password_confirmation?.message}>
                            <TextInput type="password" {...register('password_confirmation')} required minLength={10} autoComplete="new-password" {...ltrField} />
                        </FormField>
                    )}
                    {formErrors.map((item) => <Text key={item} role="alert" size="sm" color="danger">{item}</Text>)}
                    {message && <Text role="status" size="sm" color="muted">{message}</Text>}
                    <Button type="submit" variant="contrast" size="lg" loading={authenticate.isPending} className="w-full">
                        {authenticate.isPending ? t('لطفاً صبر کنید…') : registering ? t('ایجاد حساب') : t('ورود به حساب')}
                    </Button>
                </form>
                <Text size="xs" color="subtle">{t('ثبت‌نام عمومی فقط برای خریدار و هنرمند فعال است. حساب مدیر باید از سمت سرور ایجاد شود.')}</Text>
            </section>
        </Container>
    );
}
