import React, { useEffect, useRef, useState } from 'react';
import assets, { messagesDummyData } from '../assets/assets';
import { formatMessageTime } from '../lib/utils';
import { useContext } from 'react';
import { ChatContext } from '../../context/ChatContext';
import { AuthContext } from '../../context/AuthContext';



const ChatContainer = () => 
{
   
  const {messages,selectedUser,setSelectedUser,sendMessage,getMessages, typingUsers, sendReaction}=useContext(ChatContext)

  const {authUser,onlineUsers, socket}=useContext(AuthContext)

  const [input,setInput]=useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(null)
  const typingTimeoutRef = useRef(null)
  
  //FUNCTION TO SEND MESSAGGESS:
  const handleSendMessage=async(e)=>
  {
    if(e) e.preventDefault();
    if(input.trim()==='') return null;
    await sendMessage({text:input.trim()});
    setInput('');

    if (socket) {
      socket.emit('stopTyping', { receiverId: selectedUser._id });
    }
  }

  //HANDLE TYPING:
  const handleTyping = (e) => {
    setInput(e.target.value);
    
    if (socket) {
      socket.emit('typing', { receiverId: selectedUser._id });
      
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('stopTyping', { receiverId: selectedUser._id });
      }, 2000);
    }
  };

  //HANDLE VOICE NOTES:
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'video/webm' }); // Cloudinary requires video/webm encoding
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          // Send the base64 string
          await sendMessage({ audio: reader.result });
        };
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      toast.error('Microphone access denied or error occurred.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      // Stop all tracks to release mic
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
    }
  };
  
  //HANDLE SENDDING AN IMAHGE
  const handleSendImage=async(e)=>
  {
    const file=e.target.files[0];
    if(!file || !file.type.startsWith('image/')){
      toast.error('select an image file')
      return;
    } 
    const reader=new FileReader();
    reader.onload=async()=>
    {
      await sendMessage({image:reader.result});
      e.target.value=''

    }
    reader.readAsDataURL(file);


  }
  
  //another useeffect for messages
  useEffect(()=>
  {
    if(selectedUser)
    {
      getMessages(selectedUser._id)
      
    }
  },[selectedUser])




  ///USEEFFCTTT whwnwvwe theres a new mess it will update the web page
  const scrollEnd=useRef()
   useEffect(()=>{if(scrollEnd.current && messages){
      scrollEnd.current.scrollIntoView({behavior:'smooth'})
   }},[])


  return selectedUser ? (
    <div className='h-full overflow-scroll relative backdrop-blur-lg'>
      {/* this is my header */}
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-white/60 dark:border-slate-700 transition-colors'>
        <img src={selectedUser.profilePic || assets.avatar_icon} alt='' className='w-8 rounded-full bg-white/60 border border-white/80 dark:border-slate-600 shadow-sm' />
        <div className='flex-1 flex flex-col'>
          <p className='text-lg text-gray-900 dark:text-gray-100 flex items-center gap-2 font-medium leading-none'>
            {selectedUser.fullName}
            {onlineUsers.includes(selectedUser._id)&& <span className='w-2 h-2 rounded-full bg-green-500'></span>}
          </p>
          {typingUsers?.includes(selectedUser._id) ? (
            <span className="text-xs text-indigo-500 font-medium tracking-wide animate-pulse mt-1">Typing...</span>
          ) : (
            <span className="text-xs text-transparent select-none mt-1">.</span>
          )}
        </div>
        <img
          onClick={() => setSelectedUser(null)}
          src={assets.arrow_icon}
          alt=''
          className='md:hidden max-w-7 cursor-pointer dark:invert-0 invert'
        />
        <img
          src={assets.help_icon}
          alt=''
          className='max-md:hidden max-w-5 cursor-pointer dark:invert-0 invert'
        />
      </div>
      {/* CHAT AREA */}
      <div className='flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6'>
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-end gap-2 justify-end ${
              msg.senderId !== authUser._id && 'flex-row-reverse'
            }`}
          >
            {msg.image ? (
              <img
                src={msg.image}
                className='max-w-[230px] border border-gray-200 dark:border-slate-600 rounded-lg overflow-hidden mb-8 shadow-sm'
                alt=''
              />
            ) : msg.audio ? (
              <div className={`p-2 rounded-lg mb-8 shadow-sm backdrop-blur-sm flex flex-col gap-1 relative group ${
                msg.senderId === authUser._id
                  ? 'rounded-br-none bg-indigo-500/90 text-white'
                  : 'rounded-bl-none bg-white/60 dark:bg-slate-700/80 text-gray-900 dark:text-gray-100 border border-white/80 dark:border-slate-600'
              }`}>
                <audio controls className="h-10 w-48 max-w-[200px]" src={msg.audio}></audio>
                {msg.reaction && (
                  <span className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-800 rounded-full shadow-md text-xs px-1 border border-gray-200 dark:border-slate-600 z-10">
                    {msg.reaction}
                  </span>
                )}
                {/* Emoji Picker Trigger for Audio */}
                <div className={`absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-white/60 dark:border-slate-600 rounded-full py-1 px-2 shadow-[0_4px_12px_rgba(0,0,0,0.1)] z-50 pointer-events-auto ${msg.senderId === authUser._id ? '-left-[130px]' : '-right-[130px]'}`}>
                   {['👍', '❤️', '😂', '😮', '😢', '🔥'].map(emoji => (
                      <span key={emoji} className="cursor-pointer hover:scale-125 transition-transform text-base" onClick={(e) => { e.stopPropagation(); sendReaction(msg._id, emoji); }}>{emoji}</span>
                   ))}
                </div>
              </div>
            ) : (
              <div className="relative group mb-8">
                <p
                  className={`relative p-2 max-w-[200px] md:text-sm rounded-lg shadow-sm backdrop-blur-sm ${
                    msg.senderId === authUser._id
                      ? 'rounded-br-none bg-indigo-500/90 text-white'
                      : 'rounded-bl-none bg-white/60 dark:bg-slate-700/80 text-gray-900 dark:text-gray-100 border border-white/80 dark:border-slate-600'
                  }`}
                >
                  {msg.text}
                  {msg.reaction && (
                    <span className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-800 rounded-full shadow-md text-xs px-1 border border-gray-200 dark:border-slate-600 z-10">
                      {msg.reaction}
                    </span>
                  )}
                </p>
                {/* Emoji Picker Trigger for Text */}
                <div className={`absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-white/60 dark:border-slate-600 rounded-full py-1 px-2 shadow-[0_4px_12px_rgba(0,0,0,0.1)] z-50 pointer-events-auto ${msg.senderId === authUser._id ? '-left-[130px]' : '-right-[130px]'}`}>
                   {['👍', '❤️', '😂', '😮', '😢', '🔥'].map(emoji => (
                      <span key={emoji} className="cursor-pointer hover:scale-125 transition-transform text-base" onClick={(e) => { e.stopPropagation(); sendReaction(msg._id, emoji); }}>{emoji}</span>
                   ))}
                </div>
              </div>
            )}
            <div className='text-center text-xs flex flex-col items-center gap-1'>
              <img
                src={
                  msg.senderId === authUser._id
                    ? authUser.profilePic || assets.avatar_icon
                    : selectedUser?.profilePic || assets.avatar_icon
                } 
                alt=''
                className='w-7 rounded-full'
              />
              <div className="flex items-center gap-1">
                 <p className='text-gray-500 dark:text-gray-400'>{formatMessageTime(msg.createdAt)}</p>
                 {msg.senderId === authUser._id && (
                    <span className={`text-[10px] font-bold ${msg.seen ? 'text-blue-500' : 'text-gray-400'}`}>
                      {msg.seen ? '✓✓' : '✓'}
                    </span>
                 )}
              </div>
            </div>
          </div>
        ))}
        <div ref={scrollEnd}></div>
      </div>

      {/**BUTTOMMM AREEEEAA */}
    <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3 bg-white/40 dark:bg-slate-800/80 backdrop-blur-md border-t border-white/60 dark:border-slate-700 transition-colors'>
      <div className='flex-1 flex items-center bg-white/60 dark:bg-slate-900 px-3 rounded-full border border-white/80 dark:border-slate-600 shadow-sm'>
        <input onChange={handleTyping} value={input} onKeyDown={(e)=>e.key==='Enter' ? handleSendMessage(e): null} type='text' placeholder={isRecording ? '🎙️ Recording...' : 'Send a message'} className='flex-1 text-sm p-3 border-none rounded-lg outline-none text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 bg-transparent' disabled={isRecording}></input>
        <input onChange={handleSendImage } type='file' id='image' accept='image/png , image/jpeg' className='hidden'></input>
        <label htmlFor='image'>
          <img src={assets.gallery_icon} alt='' className='w-5 mr-3 cursor-pointer dark:invert-0 invert opacity-60 hover:opacity-100 transition-opacity'></img>
        </label>
        
        {/* Voice Note Mic Button */}
        {isRecording ? (
           <div onClick={stopRecording} className="w-5 mr-2 cursor-pointer flex items-center justify-center animate-pulse">
              <span className="w-3 h-3 bg-red-500 rounded-sm"></span>
           </div>
        ) : (
           <svg onClick={startRecording} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 cursor-pointer text-gray-500 hover:text-indigo-500 transition-colors" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8h-2a5 5 0 01-10 0H3a7.001 7.001 0 006 6.93V17H6v2h8v-2h-3v-2.07z" clipRule="evenodd" />
           </svg>
        )}
      </div>
      <img onClick={handleSendMessage} src={assets.send_button} alt='' className={`w-10 cursor-pointer hover:scale-105 transition-transform bg-indigo-500 rounded-full p-2 shadow-md border border-transparent ${(!input.trim() && !isRecording) ? 'opacity-50 pointer-events-none' : ''}`}></img>
    </div>

    </div>
  ) : (
    <div className='flex flex-col items-center justify-center gap-2 text-indigo-500 dark:text-indigo-400 bg-white/40 dark:bg-slate-800/50 backdrop-blur-md border border-white/60 dark:border-transparent max-md:hidden h-full rounded-2xl shadow-xl'>
      <img src={assets.logo_icon} className='max-w-16 opacity-50 drop-shadow-sm' alt='' />
      <p className='text-lg font-medium'>Chat Anytime, Anywhere</p>
    </div>
  );
};

export default ChatContainer;
