import { createContext, useState ,useContext, useEffect} from "react";
import { AuthContext } from "./AuthContext";
import toast from 'react-hot-toast';
export const ChatContext = createContext();

export const ChatProvider = ({ children }) => 
{
  const [messages,setMessages]=useState([]);
  const [users,setUsers]=useState([]);
  const [selectedUser,setSelectedUser]=useState(null);
  const [unseenMessages,setUnseenMessages]=useState({})
  const [typingUsers, setTypingUsers] = useState([]); // New state for typing indicators
  const {socket,axios}=useContext(AuthContext)

  // ALL FUNCTIONNNSS

  //FUNCTION TO GET ALL USERS FOR A SIDEBAR

  
  const getUsers = async () => {
  try {
    const { data } = await axios.get('/api/messages/users');
    console.log("getUsers() full response:", data);

    if (data) {
      console.log("Fetched users:", data.users);
      setUsers(data.users);
      setUnseenMessages(data.unseenMessages);
    } else {
      console.warn(" Response did not indicate success:", data);
    }
  } catch (error) {
    console.error("Error in getUsers:", error.message);
  }
};
  //functgion to get messages for selected user
  const getMessages=async(userId)=>
  {
    try{
      const {data}=await axios.get(`/api/messages/${userId}`);
      if(data.success)
      {
        setMessages(data.messages)

      }

    } catch(error)
    {
      toast.error(error.message);

    }
  }

  //function to send message to selected user
  const sendMessage=async(messageData)=>
  {
    try
    {
       const {data}=await axios.post(`/api/messages/send/${selectedUser._id}`, messageData)
       if(data.success)
       {
        setMessages((prevMessages)=>[...prevMessages,data.newMessage])
       }
       else
       {
         toast.error(data.message)
       }

    }
    catch(error)
    {
      toast.error(error.message)

    }
  }

  //function to send message reaction
  const sendReaction = async (messageId, reaction) => {
    try {
      const { data } = await axios.post(`/api/messages/react/${messageId}`, { reaction });
      if (data.success) {
        // Update local state immediately
        setMessages((prev) => 
          prev.map((m) => (m._id === messageId ? { ...m, reaction } : m))
        );
        // Emit via socket
        if (socket && selectedUser) {
          socket.emit('reactToMessage', { messageId, reaction, receiverId: selectedUser._id });
        }
      }
    } catch (error) {
      console.error('Error sending reaction', error);
    }
  };

  /// function to subscribe to messages for selected user
  const subscribeToMessages = () => {
    if (!socket) return;

    // Listen for new messages
    socket.on("newMessage", (newMessage) => {
      if (selectedUser && newMessage.senderId === selectedUser._id) {
        newMessage.seen = true;
        setMessages((prevMessages) => [...prevMessages, newMessage]);
        axios.put(`/api/messages/mark/${newMessage._id}`);
      } else {
        setUnseenMessages((prevUnseenMessages) => ({
          ...prevUnseenMessages, [newMessage.senderId]:
            (prevUnseenMessages[newMessage.senderId] || 0) + 1
        }));
      }
    });

    // Listen for read receipts (when our messages have been seen by the other user)
    socket.on("messagesSeen", ({ readerId }) => {
      setMessages((prev) => 
        prev.map((msg) => (msg.receiverId === readerId ? { ...msg, seen: true } : msg))
      );
    });

    // Listen for Typing indicators
    socket.on("typing", ({ senderId }) => {
      setTypingUsers((prev) => [...new Set([...prev, senderId])]);
    });

    socket.on("stopTyping", ({ senderId }) => {
      setTypingUsers((prev) => prev.filter((id) => id !== senderId));
    });

    // Listen for message reactions
    socket.on("messageReaction", ({ messageId, reaction }) => {
      setMessages((prev) => 
        prev.map((m) => (m._id === messageId ? { ...m, reaction } : m))
      );
    });
  };

  //function to unsubscribe from messages
  const unsubscribeFromMessages=()=>
  {
    if(socket) {
      socket.off('newMessage');
      socket.off('messagesSeen');
      socket.off('typing');
      socket.off('stopTyping');
      socket.off('messageReaction');
    }
  }


  useEffect(() => {
    if (socket) {
      subscribeToMessages();
    }
    return () => {
      unsubscribeFromMessages();
    };
  }, [socket, selectedUser, setMessages, setUnseenMessages]);

  const value = 
  {
    messages,users,selectedUser,getUsers,getMessages, sendMessage,setSelectedUser,unseenMessages,setUnseenMessages, typingUsers, sendReaction
   

  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
