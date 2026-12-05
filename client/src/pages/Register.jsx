import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { FormRow } from '@/components';
import { Button, Spinner } from '@/components/ui';
import AuthLayout from '@/components/AuthLayout';

const Register = () => {
  const { signup, isSigningUp } = useAuthStore();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(formData);
  };

  return (
    <AuthLayout title="Create your account" subtitle="Start connecting with the people who matter.">
      <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FormRow label="Name" name="name" placeholder="Your name" autoComplete="name" value={formData.name} onChange={handleChange} className="h-12 rounded-xl px-4 text-base" />
        <FormRow label="Email" name="email" type="email" placeholder="you@example.com" autoComplete="email" value={formData.email} onChange={handleChange} className="h-12 rounded-xl px-4 text-base" />
        <FormRow label="Password" name="password" type="password" placeholder="Enter your password" autoComplete="new-password" value={formData.password} onChange={handleChange} className="h-12 rounded-xl px-4 text-base" />
        <Button type="submit" disabled={isSigningUp} size="lg" className="mt-2 h-12 rounded-xl bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
          {isSigningUp ? <><Spinner /> Creating account...</> : 'Create account'}
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-muted-foreground">Already have an account? <Link className="font-semibold text-[var(--brand-lavender)] hover:underline" to="/login">Sign in</Link></p>
    </AuthLayout>
  );
};
export default Register;
