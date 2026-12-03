import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CustomInput from '../../components/ui/CustomInput';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const data = {
    createNewAccount: 'Create New Account',
    join: 'Join us',
    fullName: 'Full Name',
    exmName: 'Example Name',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    agree: 'I agree to the terms and privacy policy',
    createAccount: 'Create Account',
    haveAccount: 'Already have an account?',
    login: 'Log in',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-main px-4 py-12 text-text-main">
      <div className="w-full max-w-lg rounded-[28px] border border-primary/20 bg-bg-surface p-8 shadow-[0_25px_70px_rgba(38,18,66,0.12)]">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-black tracking-tight text-primary">
            {data.createNewAccount}
          </h1>
          <p className="text-sm font-medium text-text-muted">{data.join}</p>
        </div>

        <form className="space-y-5">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-bold text-text-muted">
              {data.fullName}
            </label>
            <CustomInput
              type="text"
              id="fullName"
              placeholder={data.exmName}
              required
              className="w-full rounded-xl border border-primary/20 bg-bg-secondary px-4 py-3 font-medium text-text-main placeholder-text-light transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-text-muted">
              {data.email}
            </label>
            <CustomInput
              type="email"
              id="email"
              placeholder="name@example.com"
              required
              className="w-full rounded-xl border border-primary/20 bg-bg-secondary px-4 py-3 font-medium text-text-main placeholder-text-light transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-bold text-text-muted">
              {data.password}
            </label>
            <div className="relative">
              <CustomInput
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-primary/20 bg-bg-secondary px-4 py-3 pr-11 font-medium text-text-main placeholder-text-light transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute inset-y-0 right-3 flex items-center text-sm font-bold text-text-muted"
                aria-label={showPassword ? data.hidePassword : data.showPassword}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-bold text-text-muted">
              {data.confirmPassword}
            </label>
            <div className="relative">
              <CustomInput
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-primary/20 bg-bg-secondary px-4 py-3 pr-11 font-medium text-text-main placeholder-text-light transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((value) => !value)}
                className="absolute inset-y-0 right-3 flex items-center text-sm font-bold text-text-muted"
                aria-label={showConfirmPassword ? data.hidePassword : data.showPassword}
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-3 text-sm text-text-muted">
            <input
              type="checkbox"
              required
              className="h-4 w-4 rounded border-text-light text-primary focus:ring-primary"
            />
            {data.agree}
          </label>

          <button
            type="submit"
            className="mt-2 w-full cursor-pointer rounded-xl bg-primary px-4 py-3.5 font-bold text-primary-inverse shadow-md transition-all duration-200 hover:bg-primary-hover active:bg-primary-active"
          >
            {data.createAccount}
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-medium text-text-muted">
          {data.haveAccount}{' '}
          <Link to="/login" className="font-bold text-primary underline-offset-4 hover:underline">
            {data.login}
          </Link>
        </p>
      </div>
    </div>
  );
}
