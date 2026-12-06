export const AUTH_PAGE_COPY = {
  login: {
    title: 'Login',
    prompt: 'New user?',
    linkText: 'Create an account',
    alternatePath: '/register',
  },
  register: {
    title: 'Create an account',
    prompt: 'Already have an account?',
    linkText: 'Login',
    alternatePath: '/login',
  },
} as const

export const AUTH_WELCOME_LINES = ['Hello!', 'Nice to see you!'] as const
