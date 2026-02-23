"use client"
import React from 'react';
import { User, Lock, Mail } from 'lucide-react';
import { FaGoogle } from 'react-icons/fa';

const Login = () => {
    return (
        <div className="min-h-screen w-full flex bg-background overflow-hidden relative">
            {/* Background Decorative Shape */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                <div 
                    className="absolute -left-[10%] -bottom-[10%] w-[60%] h-[70%] bg-accent rounded-tr-[100%] opacity-90 blur-[2px]"
                    style={{
                        clipPath: 'polygon(0% 0%, 100% 100%, 0% 100%)',
                        // More organic shape
                        borderRadius: '0 100% 0 0'
                    }}
                ></div>
                {/* Secondary subtle shape for depth */}
                <div className="absolute -left-[5%] -bottom-[5%] w-[55%] h-[65%] bg-accent-2 rounded-tr-[100%] opacity-40 blur-xl"></div>
            </div>

            {/* Left Side (Visual space for desktop) */}
            <div className="hidden lg:flex flex-1 items-center justify-center z-10">
                <div className="text-white p-12 max-w-lg">
                    <h1 className="text-6xl font-bold mb-4 text-primary tracking-tighter">JOIN THE FAMILY</h1>
                    <p className="text-xl opacity-90 text-primary font-medium">Find your perfect companion and give them a forever home today.</p>
                </div>
            </div>

            {/* Right Side (Login Form) */}
            <div className="flex-1 flex items-center justify-center p-6 z-10">
                <div className="w-full max-w-md bg-transparent lg:bg-white/5 lg:backdrop-blur-sm lg:p-10 rounded-3xl lg:border lg:border-white/10 transition-all duration-500">
                    
                    {/* User Avatar Circle */}
                    <div className="flex justify-center mb-8">
                        <div className="w-24 h-24 bg-surface-2 rounded-full flex items-center justify-center border-4 border-white shadow-xl overflow-hidden">
                           <img 
                             src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                             alt="Avatar"
                             className="w-full h-full object-cover"
                           />
                        </div>
                    </div>

                    <h2 className="text-4xl text-primary text-center mb-8 tracking-tight font-bold">
                        WELCOME!!
                    </h2>

                    <form className="space-y-6">
                        {/* Username Input */}
                        <div className="relative group">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted mb-1 block transition-colors group-focus-within:text-accent">
                                Username
                            </label>
                            <div className="flex items-center border-b-2 border-border transition-all duration-300 group-focus-within:border-accent py-2">
                                <User className="w-5 h-5 text-muted mr-3 group-focus-within:text-accent transition-colors" />
                                <input 
                                    type="text" 
                                    placeholder="Enter your username"
                                    className="w-full bg-transparent outline-none py-1 font-medium text-foreground placeholder:text-muted/50"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="relative group">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted mb-1 block transition-colors group-focus-within:text-accent">
                                Password
                            </label>
                            <div className="flex items-center border-b-2 border-border transition-all duration-300 group-focus-within:border-accent py-2">
                                <Lock className="w-5 h-5 text-muted mr-3 group-focus-within:text-accent transition-colors" />
                                <input 
                                    type="password" 
                                    placeholder="••••••••"
                                    className="w-full bg-transparent outline-none py-1 font-medium text-foreground placeholder:text-muted/50"
                                />
                            </div>
                            <div className="text-right mt-2">
                                <button type="button" className="text-xs font-bold text-muted hover:text-accent transition-colors tracking-tight">
                                    Forgot Password?
                                </button>
                            </div>
                        </div>

                        {/* Login Button */}
                        <div className="pt-">
                            <button className="w-full py-4 bg-accent hover:bg-accent-2 text-white font-black rounded-full shadow-lg shadow-accent/30 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 uppercase tracking-widest">
                                Login
                            </button>
                        </div>

                        <div className="relative flex items-center py-1">
                            <div className="flex-grow border-t border-border"></div>
                            <span className="flex-shrink mx-4 text-xs font-bold text-muted uppercase tracking-widest">or</span>
                            <div className="flex-grow border-t border-border"></div>
                        </div>

                        {/* Google Login Button */}
                        <button 
                            type="button"
                            className="w-full py-3.5 border-2 border-border hover:border-accent text-foreground font-bold rounded-full flex items-center justify-center gap-3 transition-all duration-300 hover:bg-surface active:scale-95"
                        >
                            <FaGoogle className="w-5 h-5 text-accent" />
                            <span className="uppercase text-sm tracking-wide">Sign in with Google</span>
                        </button>
                    </form>

                    <p className="text-center mt-4 text-sm font-medium text-muted">
                        Don't have an account? <span className="text-accent font-bold cursor-pointer hover:underline">Sign up</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
