'use client'

import axios from "axios"
import Link from "next/link"

const SigninPage = () => {

    const handleSubmit = async (formData) => {
        const payload = Object.fromEntries(formData.entries())

        try {
            const { data } = await axios.post('/api/auth/signin', payload)

            if (data.status === 1) {
                console.log("Login successful!", data.token);
                // redirect ya success message show kar sakte ho
            } else {
                console.log("Login failed:", data.error);
            }
        } catch (error) {
            console.error("API Error:", error.response?.data || error.message);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
            <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl p-8 shadow-2xl border border-white/20">

                <h2 className="text-3xl font-extrabold text-white text-center mb-6 tracking-wide">
                    Welcome Back 👋
                </h2>
                <p className="text-gray-300 text-center mb-8 text-sm">
                    Sign in to continue to your account
                </p>

                <form action={handleSubmit} className="flex flex-col gap-5">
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
                    <div className="text-end">
                        <Link href='/forget-password'>
                            Forget password ?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
                    >
                        Sign In
                    </button>
                </form>

                <div className="flex items-center justify-between mt-6">
                    <span className="h-[1px] bg-gray-700 w-1/3"></span>
                    <span className="text-gray-400 text-sm">or continue with</span>
                    <span className="h-[1px] bg-gray-700 w-1/3"></span>
                </div>

                <p className="text-gray-400 text-center mt-6 text-sm">
                    Don’t have an account?{" "}
                    <Link href="/signup" className="text-green-400 hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}
export default SigninPage