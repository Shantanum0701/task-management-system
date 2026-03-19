"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:3001/auth/register', { email, password });
      toast.success('Account created! Please login.');
      router.push('/login');
    } catch (err) {
      toast.error('Registration failed or user exists');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="flex flex-col-reverse md:flex-row w-full max-w-4xl glass-panel rounded-3xl overflow-hidden shadow-2xl">
        {/* Register Form Section */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center bg-white/60">
          <form onSubmit={handleRegister} className="w-full">
            <h2 className="text-3xl font-bold mb-2 text-slate-800">Create Account</h2>
            <p className="text-slate-500 mb-8">Join us to start managing your tasks</p>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input 
                  className="input-field" 
                  type="email" placeholder="name@company.com"
                  value={email} onChange={(e) => setEmail(e.target.value)} required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                <input 
                  className="input-field" 
                  type="password" placeholder="••••••••"
                  value={password} onChange={(e) => setPassword(e.target.value)} required 
                  minLength={6}
                />
              </div>
            </div>
            
            <button disabled={loading} className="btn-primary mt-8">
              {loading ? 'Creating...' : 'Sign Up'}
            </button>
            <p className="mt-8 text-center text-slate-600 font-medium">
              Already have an account? <Link href="/login" className="text-indigo-600 hover:text-indigo-800 transition">Log in</Link>
            </p>
          </form>
        </div>

        {/* Decorative / Brand Section */}
        <div className="md:w-1/2 bg-gradient-to-br from-indigo-500 to-fuchsia-600 p-10 flex flex-col justify-center items-center text-center text-white relative overflow-hidden">
          <div className="absolute bottom-[-20%] right-[-10%] w-[140%] h-[140%] bg-gradient-to-tr from-white/10 to-transparent rounded-full opacity-50 blur-3xl mix-blend-overlay"></div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-4 z-10">Start Your Journey</h1>
          <p className="text-indigo-100 z-10 text-lg">Experience productivity like never before. Sign up in seconds, organize easily, and conquer your day.</p>
        </div>
      </div>
    </div>
  );
}
