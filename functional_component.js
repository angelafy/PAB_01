const Counter = () => {
    const [count, setCount] = React.useState(0);

    const handleIncrement = () => setCount(count + 1);
    const handleDecrement = () => setCount(count - 1);

    return (
        <div style={{ textAlign: "center" }}>
            <h2>{count}</h2>
            <button onClick={handleDecrement}>Hapus Pesanan</button>
            <button onClick={handleIncrement}>Tambah Pesanan</button>
        </div>
    );
};

const myApp = <Counter />;
ReactDOM.createRoot(document.getElementById('root')).render(myApp);
