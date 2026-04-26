import { LoginForm } from './LoginForm'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams

  return (
    <LoginForm
      authError={typeof params.error === 'string' ? params.error : undefined}
      redirectTo={typeof params.redirectTo === 'string' ? params.redirectTo : undefined}
    />
  )
}
