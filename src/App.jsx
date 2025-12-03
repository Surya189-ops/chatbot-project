import {useState,useEffect} from 'react';
import {Chatbot} from 'supersimpledev'
import {ChatInput} from './Components/ChatInput.jsx';
import {ChatMessageData} from './Components/ChatMessages.jsx';
import './App.css'
      
     
  function App(){

      const [chatMessages,setChatMessages]=
      useState(JSON.parse(localStorage.getItem('message')) || [{
          message:'hello chatbot',
          sender:'user',
          id:'id1'
        },{
          message:'hello! how are doing',
          sender:'robot',
          id:'id2'
        },{
          message:"can you get me today's date",
          sender:'user',
          id:'id3'
        },{
          message:'Today is November 17',
          sender:'robot',
          id:'id4'}]);
      //const [chatMessages,setChatMessages]=array;
      // const chatMessages=array[0];
      // const setChatMessage=array[1];
       
      useEffect(()=>{
        Chatbot.addResponses({
          'goodbye':'Goodbye,Have a great day!',
          'give me a unique id':function(){
            return `Sure! Here's a unique ID:${crypto.randomUUID()}`;
          }
        });
      },[]);
      useEffect(()=>{
        localStorage.setItem('message',JSON.stringify(chatMessages));
      },[chatMessages]);
      return (
      <div className="app-container">
        <ChatMessageData
         chatMessages={chatMessages}
         />
         <ChatInput 
          chatMessages={chatMessages} 
          setChatMessages={setChatMessages}
        />
      </div>

      );
     }
      

export default App
