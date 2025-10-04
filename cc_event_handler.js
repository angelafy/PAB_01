// Button Component
const MyButton = (props) => {
    const handleButtonClick = () => {
        alert(props.message);
    }
    return (
        <button onClick={handleButtonClick} style={{ margin: "10px" }}>
            {props.children}
        </button>
    );
}
// App Component
const MyApp = () => {
    return (
        <div>
            <h2>Pendekatan Class Component - Event Handler</h2>
            <MyButton message="Learn React">Basic React</MyButton>
            <MyButton message="Learn JavaScript">Basic JavaScript</MyButton>
        </div>
    );
}
const myElement = <MyApp />;
const myApp = myElement;
ReactDOM.createRoot(document.getElementById('root')).render(myApp);
