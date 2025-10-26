import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-600 via-indigo-700 to-purple-800">
      <div className="absolute right-6 top-6">
        <Button variant="outline" asChild>
          <Link href="/">Back to home</Link>
        </Button>
      </div>
      <div className="mx-4 w-full max-w-md rounded-3xl border border-white/20 bg-slate-950/90 p-10 shadow-glass backdrop-blur-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl">🌸</div>
          <h1 className="text-2xl font-semibold text-white">Welcome back to EduBloom</h1>
          <p className="text-sm text-white/60">Nurturing Growth Through Data-Driven Guidance</p>
        </div>
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white" htmlFor="email">
              Email address
            </label>
            <Input id="email" type="email" placeholder="you@institution.edu" required aria-label="Email" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label className="font-medium text-white" htmlFor="password">
                Password
              </label>
              <Link href="#" className="text-xs text-primary/80 hover:text-primary">
                Forgot password?
              </Link>
            </div>
            <Input id="password" type="password" placeholder="••••••" required aria-label="Password" />
          </div>
          <Button type="submit" className="w-full" aria-label="Sign in">
            Sign in
          </Button>
        </form>
        <div className="mt-6 text-center text-xs text-white/50">
          By continuing you agree to our privacy policy and acceptable use terms.
        </div>
      </div>
    </div>
  );
}
