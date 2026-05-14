import { useNavigate } from 'react-router-dom'
import { LandingPage as LandingPageComponent } from '@/components/landing-page'

export default function LandingPage() {
    const navigate = useNavigate()

    const handleGetStarted = () => {
        navigate('/login')
    }

    const handleLogin = () => {
        navigate('/login')
    }

    return <LandingPageComponent onGetStarted={handleGetStarted} onLogin={handleLogin} />
}
