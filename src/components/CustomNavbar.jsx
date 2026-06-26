import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";

function CustomNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black py-3" style={{position:"sticky",top:"1px"}}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
        <img src={logo} width={"50px"} height={"40px"}/>
          Creamy Novo
        </Link>

        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/franchise">Franchise</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

            <li className="nav-item">
              <Link className="btn btn-warning ms-3" to="/login">
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default CustomNavbar;