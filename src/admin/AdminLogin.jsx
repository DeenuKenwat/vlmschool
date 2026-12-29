import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Lock, AlertTriangle, ArrowLeft, Database, Copy, Check } from 'lucide-react';
import { useAuth } from '@/admin/AuthContext';
import { BrandWordmark } from '@/components/ui/SchoolCrest';
import { Button } from '@/components/ui/Primitives';

export function AdminLogin() {
  const {
    signIn,
    signInWithGoogle,
    signOut,
    isAuthenticated,
    isConfigured,
    authError,
    unregisteredUser,
  } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [copiedUid, setCopiedUid] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Google sign-in failed.');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleCopyUid = async () => {
    if (!unregisteredUser?.uid) return;
    try {
      await navigator.clipboard.writeText(unregisteredUser.uid);
      setCopiedUid(true);
      setTimeout(() => setCopiedUid(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory-100 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-ivory-300 bg-white p-7 sm:p-8 shadow-panel">
        <div className="mb-6 flex flex-col items-center text-center">
          <BrandWordmark variant="dark" />
          <h1 className="mt-5 font-serif text-2xl font-semibold text-ink-900">
            Admin CMS &amp; Leads Portal
          </h1>
          <p className="mt-1 text-xs text-ink-600">
            Authorized V.L.M. School administrators only
          </p>
        </div>

        {!isConfigured && (
          <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left text-xs text-amber-900">
            <div className="flex items-start gap-2">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <p className="font-semibold">Firebase Setup Required</p>
                <p className="mt-1 leading-relaxed">
                  Add <code className="font-mono bg-amber-100 px-1 rounded">VITE_FIREBASE_*</code>{' '}
                  keys to your <code className="font-mono">.env</code> file (see{' '}
                  <code className="font-mono">.env.example</code>), deploy{' '}
                  <code className="font-mono">firestore.rules</code> &amp;{' '}
                  <code className="font-mono">storage.rules</code>, and add your first admin user in
                  Firebase Auth + Firestore <code className="font-mono">admin_users/&#123;uid&#125;</code>.
                </p>
              </div>
            </div>
          </div>
        )}

        {(error || authError) && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 space-y-2">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error || authError}</span>
            </div>
            {unregisteredUser?.uid && (
              <div className="rounded-md border border-red-200 bg-white p-2.5 text-[11px] text-ink-800 space-y-1.5">
                <p className="font-semibold">
                  To authorize this account, create Firestore doc{' '}
                  <code className="font-mono">admin_users/{unregisteredUser.uid}</code>:
                </p>
                <div className="flex items-center justify-between gap-2 rounded bg-ivory-100 px-2 py-1 font-mono text-[10.5px]">
                  <span className="truncate">{unregisteredUser.uid}</span>
                  <button
                    type="button"
                    onClick={handleCopyUid}
                    className="inline-flex shrink-0 items-center gap-1 rounded bg-forest-800 px-2 py-0.5 text-[10px] font-sans font-medium text-white hover:bg-forest-900"
                  >
                    {copiedUid ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedUid ? 'Copied' : 'Copy UID'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={signOut}
                  className="text-[11px] font-medium text-forest-800 underline underline-offset-2"
                >
                  Sign out &amp; switch account
                </button>
              </div>
            )}
          </div>
        )}

        {/* Google Sign-In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={!isConfigured || googleLoading || submitting}
          className="mb-4 flex w-full items-center justify-center gap-2.5 rounded-lg border border-ivory-300 bg-white px-4 py-2.5 text-sm font-medium text-ink-900 shadow-sm transition-colors hover:bg-ivory-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>{googleLoading ? 'Opening Google...' : 'Continue with Google'}</span>
        </button>

        <div className="relative mb-4 flex items-center">
          <div className="flex-1 border-t border-ivory-200" />
          <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-ink-500">
            or email
          </span>
          <div className="flex-1 border-t border-ivory-200" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={!isConfigured}
              placeholder="admin@vlmenglishschool.in"
              className="w-full rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm focus:border-forest-800 focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-700">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={!isConfigured}
              placeholder="••••••••"
              className="w-full rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm focus:border-forest-800 focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </label>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!isConfigured || submitting}
          >
            <Lock className="h-4 w-4" />
            {submitting ? 'Signing in...' : 'Sign In to Admin Panel'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-600 hover:text-forest-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
