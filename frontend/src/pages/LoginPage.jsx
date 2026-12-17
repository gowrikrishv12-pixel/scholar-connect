import AuthLayout from '../components/auth/AuthLayout'
import LoginForm from '../components/auth/LoginForm'

function LoginPage() {
  return <AuthLayout eyebrow="Welcome back" title="Welcome Back" description="Sign in to continue discovering scholarship and government scheme opportunities."><LoginForm /></AuthLayout>
}

export default LoginPage
