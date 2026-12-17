import AuthLayout from '../components/auth/AuthLayout'
import RegisterForm from '../components/auth/RegisterForm'

function RegisterPage() {
  return <AuthLayout eyebrow="Make it personal" title="Create Your ScholarConnect Account" description="Create your profile to discover opportunities that may match your academic and eligibility information."><RegisterForm /></AuthLayout>
}

export default RegisterPage
