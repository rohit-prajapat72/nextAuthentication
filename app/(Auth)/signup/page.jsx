
'use client'

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SignupPage = () => {
    const router = useRouter()

    const handleSubmit = async (formData) => {
        const payload = Object.fromEntries(formData.entries())

        try {
            const { data } = await axios.post('/api/auth/signup', payload)
            console.log(data);
            
            if (data.message === 'User Created Successfully') {
                router.push('/signin');
            } else {
                alert(data.error);
            }
        } catch (error) {
            console.error("API Error:", error.response?.data || error.message);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
            <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl p-8 shadow-2xl border border-white/20">

                <h2 className="text-3xl font-extrabold text-white text-center mb-6 tracking-wide">
                    Create Account ✨
                </h2>
                <p className="text-gray-300 text-center mb-8 text-sm">
                    Sign up to get started with your journey
                </p>

                <form onSubmit={(e) => {
                    e.preventDefault(); // form reload rokna
                    handleSubmit(new FormData(e.currentTarget));
                }} className="flex flex-col gap-5">
                    <div>
                        <input
                            type="text"
                            placeholder="Full Name"
                            name="name"
                            className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                        />
                    </div>
                    <div>
                        <input
                            type="email"
                            placeholder="Email Address"
                            name="email"
                            className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            name="password"
                            className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
                    >
                        Sign Up
                    </button>
                </form>

                <div className="flex items-center justify-between mt-6">
                    <span className="h-[1px] bg-gray-700 w-1/3"></span>
                    <span className="text-gray-400 text-sm">or continue with</span>
                    <span className="h-[1px] bg-gray-700 w-1/3"></span>
                </div>

                <p className="text-gray-400 text-center mt-6 text-sm">
                    Already have an account?{" "}
                    <Link href="/signin" className="text-green-400 hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );

}
export default SignupPage