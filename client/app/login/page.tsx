"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/auth/login', { email, password });
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      toast.success('Welcome back!');
      router.push('/');
    } catch (err) {
      toast.error('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-4xl glass-panel rounded-3xl overflow-hidden shadow-2xl">
        {/* Decorative / Brand Section */}
        <div className="md:w-1/2 bg-gradient-to-br from-indigo-600 to-purple-700 p-10 flex flex-col justify-center items-center text-center text-white relative overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[140%] h-[140%] bg-gradient-to-tr from-white/10 to-transparent rounded-full opacity-50 blur-3xl mix-blend-overlay"></div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-4 z-10">TaskMaster Orbit</h1>
          <p className="text-indigo-100 z-10 text-lg">Streamline your workflow, collaborate seamlessly, and achieve your goals with our modern task management solution.</p>
        </div>

        {/* Login Form Section */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center bg-white/60">
          <form onSubmit={handleLogin} className="w-full">
            <h2 className="text-3xl font-bold mb-2 text-slate-800">Welcome Back</h2>
            <p className="text-slate-500 mb-8">Please sign in to your account</p>
            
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
                />
              </div>
            </div>
            
            <button disabled={loading} className="btn-primary mt-8">
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
            <p className="mt-8 text-center text-slate-600 font-medium">
              Don't have an account? <Link href="/register" className="text-indigo-600 hover:text-indigo-800 transition">Create one</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
