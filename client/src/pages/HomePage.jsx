import React, { useState,useContext } from 'react'
import Sidebar from '../components/Sidebar'
import ChatContainer from '../components/ChatContainer'
import RightSidebar from '../components/RightSidebar'
import { ChatContext } from '../../context/ChatContext'

const HomePage = () => {
  const { selectedUser, setSelectedUser } = useContext(ChatContext);

  return (
    <div className='w-full h-screen sm:px-[15%] sm:py-[5%]'>
       <div className={`backdrop-blur-2xl bg-white/10 dark:bg-slate-900/40 border border-white/40 dark:border-slate-600/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] rounded-3xl overflow-hidden h-[100%] grid grid-cols-1 relative transition-colors duration-300 ${
  selectedUser
    ? 'md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]'
    : 'md:grid-cols-2'
}`}
>
      <Sidebar/>
      <ChatContainer/>
      <RightSidebar/>
      </div> 
    </div>
  )
}

export default HomePage
