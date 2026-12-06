import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { authenticate, getAuthErrorMessage, type AuthMode } from '../../service/auth';

export interface AuthFormValues {
	email: string;
	password: string;
	confirmPassword: string;
}

const emailFormat = z.email();

export function createAuthSchema(mode: AuthMode) {
	return z
		.object({ email: z.string(), password: z.string(), confirmPassword: z.string() })
		.superRefine((values, ctx) => {
			if (!values.email || !emailFormat.safeParse(values.email).success) {
				ctx.addIssue({ code: 'custom', path: ['email'], message: 'Enter a valid email address.' });
			}
			if (Array.from(values.email).length > 255) {
				ctx.addIssue({ code: 'custom', path: ['email'], message: 'Email must be 255 characters or fewer.' });
			}
			if (mode === 'login' && /\s/u.test(values.email)) {
				ctx.addIssue({ code: 'custom', path: ['email'], message: 'Email cannot contain whitespace.' });
			}

			const characters = Array.from(values.password).length;
			const bytes = new TextEncoder().encode(values.password).length;
			if (characters < 8) {
				ctx.addIssue({ code: 'custom', path: ['password'], message: 'Password must be at least 8 characters.' });
			}
			if (characters > 64) {
				ctx.addIssue({ code: 'custom', path: ['password'], message: 'Password must be 64 characters or fewer.' });
			}
			if (bytes > 72) {
				ctx.addIssue({ code: 'custom', path: ['password'], message: 'Password must be 72 bytes or fewer.' });
			}
			if (mode === 'register') {
				if (!values.confirmPassword) {
					ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: 'Confirm your password.' });
				} else if (values.password !== values.confirmPassword) {
					ctx.addIssue({ code: 'custom', path: ['confirmPassword'], message: 'Passwords do not match.' });
				}
				if (!/\p{Lu}/u.test(values.password)) {
					ctx.addIssue({ code: 'custom', path: ['password'], message: 'Include at least one uppercase letter.' });
				}
				if (!/\p{Nd}/u.test(values.password)) {
					ctx.addIssue({ code: 'custom', path: ['password'], message: 'Include at least one digit.' });
				}
				if (!/[\p{P}\p{S}]/u.test(values.password)) {
					ctx.addIssue({ code: 'custom', path: ['password'], message: 'Include at least one special character.' });
				}
			}
		});
}

export function useAuthForm(mode: AuthMode) {
	const [serverError, setServerError] = useState('');
	const [isSnackbarOpen, setIsSnackbarOpen] = useState(false);
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<AuthFormValues>({
		resolver: zodResolver(createAuthSchema(mode)),
		mode: 'onTouched',
		defaultValues: { email: '', password: '', confirmPassword: '' },
	});

	const onSubmit: SubmitHandler<AuthFormValues> = async (values) => {
		setServerError('');
		setIsSnackbarOpen(false);

		try {
			await authenticate(mode, values);
			navigate('/', { replace: true });
		} catch (error: unknown) {
			setServerError(getAuthErrorMessage(error, mode));
			setIsSnackbarOpen(true);
		}
	};

	const closeSnackbar = () => {
		setIsSnackbarOpen(false);
	};

	const handleSnackbarExited = () => {
		setServerError('');
	};

	return {
		closeSnackbar,
		handleSnackbarExited,
		errors,
		isSubmitting,
		isSnackbarOpen,
		onSubmit: handleSubmit(onSubmit),
		register,
		serverError,
	};
}
