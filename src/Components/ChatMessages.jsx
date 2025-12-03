import dayjs from 'dayjs';
import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/profile-1.jpg'
import {useRef,useEffect} from 'react';

function timeFunction(){
  let Hrs=Number(dayjs().format('HH'));
  let Mins=Number(dayjs().format('mm'));
  let Minutes=(Mins<10)?`0${Mins}`:Mins;
  let Hours=(Hrs<10)?`0${Hrs}`:Hrs;
  if(Hrs>=12){
    if(Hrs===12){
      return (`${Hours}:${Minutes}pm`)
    }
    let conv=Number(Hours)-12;
    let final=(conv<10)?`0${conv}`:conv;
    return (`${final}:${Minutes}pm`);
  }
  return (`${Hours}:${Minutes}am`);
}
export function ChatMessage({message,sender}){
        // const message=props.message;
        // const sender=props.sender;
        // const {message,sender}=props;
        /*if(sender==='robot'){
          return (
            <div>
              <img src="robot.png" width="50"/>
              {message}
            </div>
          );
        }*/
        return(
          <div className={sender==='user'?"user-chat-container":"robot-chat-container"}>
            {sender==='robot' && <img className="chat-profile-img" src={RobotProfileImage}/>}
              <div className="chat-message">
                <span className="message">{message}</span> <span className="time">{timeFunction()}</span>
              </div>
            {sender==='user' && <img className="chat-profile-img" src={UserProfileImage} width/>}
          </div>
        );
     }
export function ChatMessageData({chatMessages})
     {
      const chatMessagesRef=useRef(null);

      useEffect(()=>{
        const containerElem=chatMessagesRef.current
        if(containerElem){
          containerElem.scrollTop=containerElem.scrollHeight;
        }
      },[chatMessages]);
       return (
        <div className="chat-messages-container"
        ref={chatMessagesRef}
        >
         {chatMessages.map((ChatMessagee)=>{
          return(
            <ChatMessage 
              message={ChatMessagee.message} 
              sender={ChatMessagee.sender} 
              key={ChatMessagee.id}
            />  
          );
       })}
       </div>
      );
     }