import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import assets from '../assets/assets'
import { AuthContext } from '../../context/AuthContext'


const ProfilePage = () => {
  
  const {authUser, updateProfile}=useContext(AuthContext)

  const [selectedImg, setSelectedImg] = useState(null)
  const navigate = useNavigate()
  const [name, setName] = useState(authUser.fullName)  
  const [bio, setBio] = useState(authUser.bio)
  
  const handleSubmit=async(e)=>{
    e.preventDefault();
    if(!selectedImg)
    {
      await updateProfile({fullName:name,bio})
      navigate('/')
      return;

    }
    const reader=new FileReader();
    reader.readAsDataURL(selectedImg);
    reader.onload=async()=>
      {
        const base64Image=reader.result;
        await updateProfile({profilePic:base64Image,fullName:name,bio})
        navigate('/')

      }
   
  }
  return (
    <div className='min-h-screen flex items-center justify-center transition-colors duration-300'>
      <div className='w-5/6 max-w-2xl bg-white/40 dark:bg-slate-800/80 backdrop-blur-2xl text-gray-900 dark:text-gray-100 border border-white/60 dark:border-slate-700/50 flex items-center justify-between max-sm:flex-col-reverse rounded-2xl shadow-xl'>

        {/* Left side: Profile form */}
        <form onSubmit={handleSubmit}className='flex flex-col gap-5 p-10 flex-1'>
          <h3 className='text-lg'>Profile details</h3>

          <label htmlFor='avatar' className='flex items-center gap-3 cursor-pointer'>
            <input
              type='file'
              id='avatar'
              accept='.png, .jpg, .jpeg'
              hidden
              onChange={(e) => setSelectedImg(e.target.files[0])}
            />
            <img
              src={selectedImg ? URL.createObjectURL(selectedImg) : assets.avatar_icon}
              alt='Profile'
              className={`w-12 h-12 object-cover ${selectedImg && 'rounded-full'}`}
            />
             Upload Profile Image
          </label>

          <input onChange={(e)=>setName(e.target.value)} value={name} type='text' required placeholder='Your Name' className='p-2 bg-transparent border border-gray-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 placeholder-gray-400 dark:placeholder-gray-500'>
          </input>
           <textarea  onChange={(e)=>setBio(e.target.value)} value={bio} placeholder='Write Profile Bio' required className='p-2 bg-transparent border border-gray-300 dark:border-slate-600 rounded-md outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 placeholder-gray-400 dark:placeholder-gray-500'
           rows={4}></textarea>
           <button type='submit' className="bg-gradient-to-r from-purple-400 to-violet-600 hover:from-purple-500 hover:to-violet-700 text-white p-2 rounded-full text-lg cursor-pointer transition-colors shadow-md">Save</button>
        </form>

        {/* Right side: Illustration or chat icon */}
        <img
         src={selectedImg ? URL.createObjectURL(selectedImg) : (authUser?.profilePic || assets.logo_icon)}
         className="w-40 h-40 object-cover rounded-full mx-10 max-sm:mt-10 border-4 border-indigo-400 dark:border-violet-500 shadow-md bg-white"
          alt="Profile"
         />
      </div>
    </div>
  )
}

export default ProfilePage
