import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { LoginScreen } from '@/components/login-screen'

export default function LoginPage() {
    const navigate = useNavigate()
    const { login } = useAuth()

    const handleLogin = (role: 'super_admin' | 'school_admin' | 'teacher') => {
        login(role)
        navigate('/dashboard')
    }

    return <LoginScreen onLogin={handleLogin} />
}
