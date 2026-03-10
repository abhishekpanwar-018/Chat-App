import React, { useContext, useEffect, useState } from "react";
import "./Chat.css";
import LeftSideBar from "../../component/LeftSideBar/LeftSIdeBar";
import ChatBox from "../../component/ChatBox/Chatbox";
import RightSideBar from "../../component/RightSideBar/RightSideBar";
import { AppContext } from "../../context/AppContext";
const Chat = () => {
  const { chatData, userData } = useContext(AppContext);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (chatData && userData) {
      setLoading(false);
    }
  }, [chatData, userData]);

  useEffect(() => {}, [chatData, userData]);
  return (
    <div className="chat">
      {loading ? (
        <p className="loading">loading....</p>
      ) : (
        <div className="chat-container">
          <LeftSideBar />
          <ChatBox />
          <RightSideBar />
        </div>
      )}
    </div>
  );
};

export default Chat;
