import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { FormRow } from '@/components';
import { Button, Spinner } from '@/components/ui';
import AuthLayout from '@/components/AuthLayout';

const Login = () => {
  const { login, isLoggingIn } = useAuthStore();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData);
  };

  return (
    <AuthLayout title="Welcome back." subtitle="Pick up the conversation where you left off.">
      <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FormRow label="Email" name="email" type="email" placeholder="you@example.com" autoComplete="email" value={formData.email} onChange={handleChange} className="h-12 rounded-xl px-4 text-base" />
        <FormRow label="Password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" value={formData.password} onChange={handleChange} className="h-12 rounded-xl px-4 text-base" />
        <Button type="submit" disabled={isLoggingIn} size="lg" className="mt-2 h-12 rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
          {isLoggingIn ? <><Spinner /> Signing in...</> : 'Sign in'}
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-muted-foreground">New to Knot? <Link className="font-semibold text-[var(--brand-lavender)] hover:underline" to="/register">Create an account</Link></p>
    </AuthLayout>
  );
};
export default Login;
