import { useNavigate } from 'react-router-dom';
import { LoginBrandPanel } from '../components/auth/LoginBrandPanel';
import { LoginForm } from '../components/auth/LoginForm';
import { authService } from '../services/authService';
import type { AuthSession } from '../types/auth';

interface LoginPageProps {
  onLoginSuccess: (session: AuthSession) => void;
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const navigate = useNavigate();

  const handleLogin = async (identifier: string, password: string) => {
    const session = await authService.login({ identifier, password });
    onLoginSuccess(session);
    navigate(session.user.portalRole === 'EMPLOYEE' ? '/employee' : '/dashboard', {
      replace: true,
    });
  };

  const handleForgotPassword = async (identifier: string): Promise<string> => {
    const result = await authService.requestPasswordReset({ identifier });
    return `${result.message} (${result.sentTo})`;
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white lg:flex-row">
      <LoginBrandPanel />
      <LoginForm onLogin={handleLogin} onForgotPassword={handleForgotPassword} />
    </div>
  );
}
