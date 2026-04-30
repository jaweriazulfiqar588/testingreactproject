import { Link } from "react-router-dom";


export default function Header() {
  return (
    <header>
       
<h1 style={{ textAlign: "center" }}>
  Welcome to the Header 
</h1>
      <nav className="navbar navbar-expand-lg">
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav align-items-center gap-3">
            <li className="nav-item">
              <Link className="nav-link text-dark" to="/about">ABOUT</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-danger" to="/task">TASK</Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link text-info" to="/react">REACT</Link>
            </li>
            <li className="nav-item">
  <Link className="nav-link text-primary" to="/products">
    Form
  </Link>
</li>
            
            <li className="nav-item">
              <Link className="nav-link text-warning" to="/career">CAREER</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-success" to="/user/10">USER</Link>
            </li>
          
          </ul>
        </div>
      </nav>
    </header>
  );
}

