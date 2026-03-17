import React, { useState, useContext } from 'react'
import assets from '../assets/assets'
import { AuthContext } from '../../context/AuthContext'


const LoginPage = () => {
  const [currState, setCurrState] = useState('Sign Up')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [bio, setBio] = useState('')
  const [isDataSubmitted, setIsDataSubmitted] = useState(false)

  const {login} =useContext(AuthContext)

  const handleSubmit = (e) => 
  {
    e.preventDefault();

    if (currState === 'Sign Up' && !isDataSubmitted)
    {
      setIsDataSubmitted(true);
      return;
    }
   
    const credentials =
    currState === 'Sign Up'
      ? { fullName, email, password, bio }
      : { email, password };  

    login(currState === 'Sign Up' ? 'signup' : 'login', credentials);


  }

  const toggleState = () => {
    setCurrState(currState === 'Sign Up' ? 'Login' : 'Sign Up')
    setIsDataSubmitted(false)
    setFullName('')
    setEmail('')
    setPassword('')
    setBio('')
  }

  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
      {/* LEFT */}
      <div className="bg-slate-900/20 dark:bg-transparent p-6 rounded-3xl backdrop-blur-xl shadow-lg border border-white/20 dark:border-transparent">
        <img src={assets.logo_big} alt='App Logo' className='w-[min(30vw,250px)] drop-shadow-md' />
      </div>

      {/* RIGHT */}
      <form
        onSubmit={handleSubmit}
        className='w-[380px] sm:w-[400px] border border-white/60 dark:border-slate-700/50 bg-white/40 dark:bg-slate-800/80 backdrop-blur-xl p-6 flex flex-col gap-6 rounded-2xl shadow-xl transition-colors'
      >
        <h2 className='font-medium text-2xl flex justify-between items-center'>
          {currState}
          <img
            src={assets.arrow_icon}
            alt='Toggle'
            className='w-5 cursor-pointer dark:invert-0 invert'
            onClick={toggleState}
          />
        </h2>

        {currState === 'Sign Up' && !isDataSubmitted && (
          <input
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
            type='text'
            placeholder='Full Name'
            required
            className='p-2 bg-transparent border border-gray-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 placeholder-gray-400 dark:placeholder-gray-500'
          />
        )}

        {!isDataSubmitted && (
          <>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type='email'
              placeholder='Email Address'
              required
              className='p-2 bg-transparent border border-gray-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 placeholder-gray-400 dark:placeholder-gray-500'
            />

            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type='password'
              placeholder='Password'
              required
              className='p-2 bg-transparent border border-gray-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 placeholder-gray-400 dark:placeholder-gray-500'
            />
          </>
        )}

        {currState === 'Sign Up' && isDataSubmitted && (
          <textarea
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            rows={4}
            placeholder='Provide a short bio'
            required
            className='p-2 bg-transparent border border-gray-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 placeholder-gray-400 dark:placeholder-gray-500'
          />
        )}

        <button
          type='submit'
          className='py-3 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white rounded-md cursor-pointer transition-colors font-medium shadow-md'
        >
          {currState === 'Sign Up'
            ? isDataSubmitted
              ? 'Submit Bio'
              : 'Create Account'
            : 'Login Now'}
        </button>

        <label className='flex items-center gap-2 text-sm cursor-pointer'>
          <input type='checkbox' className='accent-indigo-600' />
          <span className="opacity-80">Agree to the terms & privacy policy</span>
        </label>

        {/* TOGGLE LINK */}
        <p className='text-sm text-center opacity-80'>
          {currState === 'Sign Up' ? (
            <>
              Already have an account?{' '}
              <span
                onClick={toggleState}
                className='text-indigo-600 dark:text-indigo-400 font-medium underline cursor-pointer hover:text-indigo-500'
              >
                Login
              </span>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <span
                onClick={toggleState}
                className='text-indigo-600 dark:text-indigo-400 font-medium underline cursor-pointer hover:text-indigo-500'
              >
                Sign Up
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  )
}

export default LoginPage
