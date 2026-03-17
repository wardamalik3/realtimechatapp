import React, { useContext, useEffect,useState } from 'react';
import assets, { imagesDummyData } from '../assets/assets';
import ChatContainer from './ChatContainer';
import { ChatContext } from '../../context/ChatContext';
import { AuthContext } from '../../context/AuthContext';

const RightSidebar = () => 
{

  const {selectedUser,messages}=useContext(ChatContext);
  const {logout,onlineUsers}=useContext(AuthContext);
  const [msgImages,setMsgImages]=useState([])

 useEffect(() => {
  setMsgImages(
    messages
      .filter(msg => msg.image)      
      .map(msg => msg.image)       
  );
}, [messages]);

  return (
    selectedUser && (
      <div className={`bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border-l border-white/60 dark:border-slate-700/50 text-gray-900 dark:text-gray-100 w-full relative overflow-y-scroll rounded-r-xl transition-colors duration-300 ${selectedUser ? 'max-md:hidden' : ''}`}>
        <div className="pt-16 flex flex-col items-center gap-2 text-xs mx-auto">
          <img
            src={selectedUser?.profilePic || assets.avatar_icon}
            alt=""
            className="w-20 aspect-[1/1] rounded-full bg-white shadow-md border-2 border-gray-200 dark:border-slate-600"
          />
          <h1 className="px-10 text-xl font-medium mx-auto flex items-center gap-2">
            {onlineUsers.includes(selectedUser._id) && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
            {selectedUser.fullName}
          </h1>
          <p className="px-10 mx-auto opacity-80">{selectedUser.bio}</p>
        </div>
        <hr className="border-white/60 dark:border-slate-700 my-4" />
        <div className="px-5 text-xs">
          <p>Media</p>
          <div className="mt-2 max-h-[200px] overflow-y-scroll grid grid-cols-2 gap-2">
            {msgImages.map((url, index) => (
              <div
                key={index}
                onClick={() => window.open(url)}
                className="cursor-pointer rounded"
              >
                <img src={url} alt="" className="h-full rounded-md" />
              </div>
            ))}
          </div>
        </div>
        <button onClick={()=>logout()} className='absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white border-none text-sm font-medium py-2 px-20 rounded-full cursor-pointer shadow-md transition-colors'
        >Logout</button>
      </div>
    )
  );
};

export default RightSidebar;
