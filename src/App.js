import logo from './logo.svg';
import './App.css';
 import data from './data.json';
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
         {data.map(item => (
  <div key={item.id}>{item.nombre}</div>
 ))}
      </header>
    </div>
  );
}

export default App;
