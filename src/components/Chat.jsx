import { useEffect, useRef, useState } from 'react';
import { BASE_URL } from '../utils/constants';
import { FIELD_LIMITS } from '../utils/fieldLimits';
import CharCounter from './CharCounter';
import { createSocketConnection } from './../utils/socket';
import { useParams, useLocation, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import axios from 'axios';

const getMessages = async (targetId) => {
  try {
    const chat = await axios.get(BASE_URL + '/chat/' + targetId, {
      withCredentials: true,
    });
    return chat.data.messages;
  } catch (err) {
    console.log(err);
  }
};

const Avatar = ({ name, photoUrl }) => {
  if (photoUrl) {
    return (
      <div className="w-8 rounded-full">
        <img src={photoUrl} alt={name} />
      </div>
    );
  }
  return (
    <div className="w-8 rounded-full bg-neutral text-neutral-content flex items-center justify-center">
      <span className="text-xs">{name?.[0]?.toUpperCase() || '?'}</span>
    </div>
  );
};

const Chat = () => {
  const [message, setMessage] = useState('');
  const [messageQueue, setMessageQueue] = useState([]);
  const [messageFocused, setMessageFocused] = useState(false);
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const userId = user?._id;
  const targetId = params.targetId;
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  const [otherUser, setOtherUser] = useState(location.state?.targetUser || null);

  useEffect(() => {
    getMessages(targetId).then((chat) => {
      setMessageQueue(chat || []);
      if (!otherUser) {
        const fromHistory = (chat || []).find(
          (m) => m.senderId?._id !== userId
        )?.senderId;
        if (fromHistory) setOtherUser(fromHistory);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId]);

  useEffect(() => {
    if (!userId) return;
    const socket = createSocketConnection();
    socketRef.current = socket;
    socket.emit('joinChat', { targetId });
    socket.on('receivedMessage', (data) => {
      setMessageQueue((messageQueue) => [...messageQueue, data]);
    });
    return () => {
      socket.disconnect();
    };
  }, [userId, targetId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messageQueue]);

  const trimmed = message.trim();
  const overLimit = message.length > FIELD_LIMITS.chatMessage;

  const handleSend = () => {
    if (!trimmed || overLimit || !socketRef.current) return;
    socketRef.current.emit('sendMessage', {
      targetId,
      message: trimmed,
      timeStamp: new Date(),
    });
    setMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[85vh] my-6 mx-auto w-full max-w-2xl px-4">
      <div className="flex flex-col flex-1 min-h-0 rounded-box border border-base-300 bg-base-100 shadow-xl overflow-hidden">
        <div className="navbar bg-base-200 shrink-0 px-3">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-ghost btn-circle btn-sm"
            aria-label="Back"
          >
            ←
          </button>
          <div className="flex items-center gap-2 ml-1">
            <Avatar name={otherUser?.firstName} photoUrl={otherUser?.photoUrl} />
            <span className="font-semibold">
              {otherUser?.firstName
                ? `${otherUser.firstName} ${otherUser.lastName || ''}`.trim()
                : 'Chat'}
            </span>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 flex flex-col gap-1">
          {messageQueue.length === 0 && (
            <div className="m-auto text-center opacity-60">
              <p>No messages yet</p>
              <p className="text-sm">Say hi 👋</p>
            </div>
          )}
          {messageQueue.map((data, index) => {
            const isMine = data.senderId?._id === userId;
            return (
              <div
                key={index}
                className={`chat ${isMine ? 'chat-end' : 'chat-start'}`}
              >
                <div className="chat-image avatar">
                  <Avatar
                    name={data.senderId?.firstName}
                    photoUrl={isMine ? user?.photoUrl : otherUser?.photoUrl}
                  />
                </div>
                <div className="chat-header text-xs opacity-60">
                  {data.senderId?.firstName}
                  <time className="ml-1">
                    {new Date(data.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </time>
                </div>
                <div
                  className={`chat-bubble ${isMine ? 'chat-bubble-primary' : ''}`}
                >
                  {data.text}
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        <div className="shrink-0 border-t border-base-300 bg-base-200 p-3">
          <div className="flex items-end gap-2">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onFocus={() => setMessageFocused(true)}
              onBlur={() => setMessageFocused(false)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              rows={1}
              className="textarea textarea-bordered w-full resize-none"
              maxLength={FIELD_LIMITS.chatMessage}
            ></textarea>
            <button
              onClick={handleSend}
              disabled={!trimmed || overLimit}
              className="btn btn-primary btn-circle shrink-0"
              aria-label="Send"
            >
              ➤
            </button>
          </div>
          <div className="flex justify-end mt-1">
            <CharCounter
              value={message}
              max={FIELD_LIMITS.chatMessage}
              show={messageFocused}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
