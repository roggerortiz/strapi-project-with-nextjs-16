'use server'

import { loginUserService, registerUserService } from '@/lib/strapi'
import { SigninFormSchema, SignupFormSchema, type FormState } from '@/validations/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const cookieConfig = {
  path: '/',
  maxAge: 60 * 60 * 24 * 7, // 1 week
  httpOnly: true, // Only accesible by the server
  domain: process.env.HOST ?? 'localhost',
  secure: process.env.NODE_ENV === 'production'
}

export async function registerUserAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const fields = {
    username: formData.get('username') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string
  }

  const validatedFields = SignupFormSchema.safeParse(fields)

  if (!validatedFields.success) {
    const flattenedErrors = z.flattenError(validatedFields.error)

    return {
      success: false,
      message: 'Validation error',
      strapiErrors: null,
      zodErrors: flattenedErrors.fieldErrors,
      data: {
        ...prevState.data,
        ...fields
      }
    }
  }

  const response = await registerUserService(validatedFields.data)

  if (!response || response.error) {
    return {
      success: false,
      message: 'Registration error',
      strapiErrors: response?.error,
      zodErrors: null,
      data: {
        ...prevState.data,
        ...fields
      }
    }
  }

  const cookieStore = await cookies()
  cookieStore.set('jwt', response.jwt, cookieConfig)
  redirect('/dashboard')
}

export async function loginUserAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const fields = {
    identifier: formData.get('identifier') as string,
    password: formData.get('password') as string
  }

  const validatedFields = SigninFormSchema.safeParse(fields)

  if (!validatedFields.success) {
    const flattenedErrors = z.flattenError(validatedFields.error)

    return {
      success: false,
      message: 'Validation error',
      strapiErrors: null,
      zodErrors: flattenedErrors.fieldErrors,
      data: {
        ...prevState.data,
        ...fields
      }
    }
  }

  const response = await loginUserService(validatedFields.data)

  if (!response || response.error) {
    return {
      success: false,
      message: 'Login error',
      strapiErrors: response?.error,
      zodErrors: null,
      data: {
        ...prevState.data,
        ...fields
      }
    }
  }

  const cookieStore = await cookies()
  cookieStore.set('jwt', response.jwt, cookieConfig)
  redirect('/dashboard')
}
