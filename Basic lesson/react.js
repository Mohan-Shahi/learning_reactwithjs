const container = document.querySelector('.js-container');

const button = <button>hello</button>;
const paragrah = <p>My name is mohan shahi</p>

const div = (
    <div>
        {button}
        {paragrah}
    </div>
)

ReactDOM.createRoot(container).render(div);