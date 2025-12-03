 import {useState} from 'react';
 import {Chatbot} from 'supersimpledev'
 export function ChatInput({chatMessages,setChatMessages}){
        const [inputText,setInputText]=useState('');
        function saveInputText(event){
          setInputText(event.target.value);
        }
        function sendMessage(){
          setInputText('');
          const newChatMessage=[
          ...chatMessages,
          {
            message:inputText,
            sender:'user',
            id:crypto.randomUUID()
          }
         ];
          setChatMessages(newChatMessage);
          
          const response=Chatbot.getResponse(inputText);
          setChatMessages([
          ...newChatMessage,
          {
            message:response,
            sender:'robot',
            id:crypto.randomUUID()
          }
       ]);
       setInputText('');
        }
        function enterFunction(event){
          if(event.key==='Enter'){
            sendMessage();
          }
          if(event.key==='Escape'){
            setInputText('');
          }
        }
        function clearMessages(){
          setChatMessages([]);
          //clears entrie page
          //starts freshchat
        }
        return (
          <div className="chat-input-container">
            <input className="chat-input" onChange={saveInputText}
             onKeyDown={enterFunction}
             placeholder="send message to chatBot"
             value={inputText}
            />
            <button className="send-button" onClick={sendMessage}>Send</button>
            <button onClick={clearMessages} className='clear-button'>Clear</button>
            
          </div>
      );
     }