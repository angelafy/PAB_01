class Counter extends React.Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };

    decrement = () => {
        this.setState({ count: this.state.count - 1 });
    };

    render() {
        return (
            <div style={{ textAlign: "center" }}>
                <h2>{this.state.count}</h2>
                <button onClick={this.decrement}>-1</button>
                <button onClick={this.increment}>+1</button>
            </div>
        );
    }
}

ReactDOM.createRoot(document.getElementById('root')).render(<Counter />);