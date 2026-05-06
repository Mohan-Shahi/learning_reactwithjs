const container = document.querySelector('.js-container');

const ChatInput = ()=>{
    return (
        <div class="chatinput-container">
            <input type="text" placeholder="Send a message to Chatbot" size="30" />
            <button id="send">Send</button>
        </div>
    );
}

const ChatMessage = ({message,sender})=>{
    
    if(sender == 'user'){
        return (
            <div class="user-container">
                <p>{message}</p>
                <img src="user.png" width="50" />
            </div>
        );
    }

    return(
        <div class="robot-container">
            <img src="robot.png" width="50" />
            <p>{message}</p>
        </div>
    );

}

const chatapp = (
    <>
     <ChatInput />
     <div class="conten-message">
        <ChatMessage message="hello chatbot" sender="user" />
        <ChatMessage message="Sorry, I didn't quite understand that.!" sender="robot" />
        <ChatMessage message="hello chatbot" sender="user" />
        <ChatMessage message="Sorry, I didn't quite understand that.!" sender="robot" />
        <ChatMessage message="hello chatbot" sender="user" />
        <ChatMessage message="Sorry, I didn't quite understand that.!" sender="robot" />
        <ChatMessage message="hello chatbot" sender="user" />
        <ChatMessage message="Sorry, I didn't quite understand that.!" sender="robot" />
     </div>
    </>
)

ReactDOM.createRoot(container).render(chatapp);