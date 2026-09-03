import { useEffect, useState } from 'react';
import BusinessApp from '../frontend/src/App.jsx';
import './index.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

function Login({ onLogin, error, loading }) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const submit = async (event) => {
		event.preventDefault();
		await onLogin(email, password);
	};
	return <main className="flex min-h-screen items-center justify-center p-4" dir="rtl"><form onSubmit={submit} className="w-full max-w-md rounded-[28px] border border-sky-100 bg-white p-6 shadow-2xl"><div className="mb-6"><p className="text-sm text-cyan-600">سیستم مدیریت حسابفا</p><h1 className="mt-2 text-3xl font-black text-slate-900">ورود به حساب</h1></div>{error && <p className="mb-4 rounded-xl bg-rose-500/10 p-3 text-sm text-rose-700">{error}</p>}<label className="block text-sm font-semibold text-slate-700">ایمیل<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-sky-200 bg-sky-50 px-3 py-3" /></label><label className="mt-4 block text-sm font-semibold text-slate-700">رمز عبور<input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-sky-200 bg-sky-50 px-3 py-3" /></label><button disabled={loading} className="mt-6 w-full rounded-xl bg-cyan-500 px-4 py-3 font-bold text-slate-950 disabled:opacity-50">{loading ? 'در حال ورود ...' : 'ورود'}</button></form></main>;
}

function App() {
	const [session, setSession] = useState(() => localStorage.getItem('hesabfa-token'));
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(Boolean(session));
	const [error, setError] = useState('');
	useEffect(() => {
		if (!session) return undefined;
		fetch(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${session}` } }).then(async (response) => {
			if (!response.ok) throw new Error('جلسه شما منقضی شده است.');
			setUser(await response.json());
		}).catch(() => { localStorage.removeItem('hesabfa-token'); setSession(null); setError('لطفاً دوباره وارد شوید.'); }).finally(() => setLoading(false));
		return undefined;
	}, [session]);
	const login = async (email, password) => {
		setLoading(true); setError('');
		try {
			const response = await fetch(`${API_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
			const body = await response.json();
			if (!response.ok) throw new Error(body.error || 'ورود ناموفق بود.');
			localStorage.setItem('hesabfa-token', body.token); setSession(body.token);
		} catch (reason) { setError(reason.message); } finally { setLoading(false); }
	};
	if (loading) return <div className="flex min-h-screen items-center justify-center text-slate-600" dir="rtl">در حال بررسی جلسه ...</div>;
	if (!session) return <Login onLogin={login} error={error} loading={loading} />;
	return <BusinessApp isAdminUser={['OWNER', 'ADMIN', 'MAIN_USER'].includes(user?.role)} />;
}

export default App;
