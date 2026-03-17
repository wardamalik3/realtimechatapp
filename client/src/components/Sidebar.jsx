import React, { useEffect, useState, useContext } from 'react';
import assets from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { ChatContext } from '../../context/ChatContext';
import { ThemeContext } from '../../context/ThemeContext';

const Sidebar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { logout, onlineUsers } = useContext(AuthContext);
  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages
  } = useContext(ChatContext);

  const [input, setInput] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.fullName.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div className={`bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border-r border-white/60 dark:border-slate-700/50 h-full p-5 rounded-l-xl overflow-y-scroll transition-colors duration-300 ${selectedUser ? 'max-md:hidden' : ''}`}>
      {/* Header */}
      <div className='pb-5'>
        <div className='flex justify-between items-center'>
          <div className="bg-slate-900/20 dark:bg-transparent px-3 py-1 rounded-xl backdrop-blur-md w-max shadow-sm border border-white/20 dark:border-transparent">
             <img src={assets.logo} alt='logo' className='max-w-32' />
          </div>
          <div className='relative py-2 group'>
            <img src={assets.menu_icon} alt='menuicon' className='max-h-5 cursor-pointer dark:invert-0 invert' />
            <div className='absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 shadow-xl hidden group-hover:block transition-colors'>
              <p onClick={() => navigate('/profile')} className='cursor-pointer text-sm hover:text-indigo-600 dark:hover:text-indigo-400'>Edit Profile</p>
              <hr className='my-2 border-t border-gray-200 dark:border-slate-500' />
              <p onClick={toggleTheme} className='cursor-pointer text-sm hover:text-indigo-600 dark:hover:text-indigo-400'>
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </p>
              <hr className='my-2 border-t border-gray-200 dark:border-slate-500' />
              <p onClick={() => logout()} className='cursor-pointer text-sm hover:text-indigo-600 dark:hover:text-indigo-400'>Logout</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className='bg-white/60 dark:bg-slate-700 border border-white/80 dark:border-slate-600 rounded-full flex items-center gap-2 py-3 px-4 mt-5 transition-colors shadow-sm'>
          <img src={assets.search_icon} alt='Search' className='w-3 dark:invert-0 invert opacity-50 dark:opacity-100' />
          <input
            onChange={(e) => setInput(e.target.value)}
            type='text'
            className='bg-transparent border-none outline-none text-gray-900 dark:text-gray-100 text-xs placeholder-gray-400 dark:placeholder-gray-400 flex-1'
            placeholder='Search User....'
          />
        </div>
      </div>

      {/* DEBUG BOX */}
      

      {/* USERS LIST */}
      <div className='flex flex-col'>
        {filteredUsers.map((user) => (
          <div
            onClick={() => {
              setSelectedUser(user);
              setUnseenMessages((prev) => ({ ...prev, [user._id]: 0 }));
            }}
            key={user._id}
            className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm hover:bg-white/60 dark:hover:bg-slate-700/50 transition-colors ${selectedUser?._id === user._id && 'bg-white/60 dark:bg-slate-700'}`}
          >
            <img src={user?.profilePic || assets.avatar_icon} alt='' className='w-[35px] aspect-[1/1] rounded-full' />
            <div className='flex flex-col leading-5'>
              <p>{user.fullName}</p>
              <span className={`text-xs ${onlineUsers.includes(user._id) ? 'text-green-400' : 'text-neutral-400'}`}>
                {onlineUsers.includes(user._id) ? 'Online' : 'Offline'}
              </span>
            </div>

            {unseenMessages[user._id] > 0 && (
              <p className='absolute top-4 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-indigo-500 text-white'>
                {unseenMessages[user._id]}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
