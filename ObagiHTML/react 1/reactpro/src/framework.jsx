import './styles/framework.css';

function App() {
  return (
    <div className="container mt2">
      <header className="flex spaceBetween flexCenter mb2">
        <h1 className="h1">Welcome</h1> [cite: 3, 61, 64, 66, 67, 69, 70]
        <img src="logo.png" className="logo" alt="Logo" /> [cite: 83]
      </header>

      <div className="card cardShadow p2"> [cite: 36, 41, 71]
        <div className="cardHeader">
          <h3 className="h3">Login Form</h3> [cite: 5, 37]
        </div>
        
        <form className="cardBody"> [cite: 38]
          <div className="formGroup"> [cite: 51]
            <label className="label">Email</label> [cite: 49]
            <input className="input" type="email" /> [cite: 45]
          </div>

          <div className="formGroup"> [cite: 51]
            <label className="label">Password</label> [cite: 49]
            <input className="input inputError" type="password" /> [cite: 45, 46]
            <span className="errorText">Required field</span> [cite: 53]
          </div>

          <button className="btn btnPrimary">Sign In</button> [cite: 19, 20]
        </form>
      </div>
      
      <div className="mt2">
        <span className="badge badgeSuccess">Online</span> [cite: 69, 73, 75]
      </div>
    </div>
  );
}

export default App;