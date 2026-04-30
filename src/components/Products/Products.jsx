import { Link, Outlet } from "react-router-dom";

export default function Products() {
  return (
    <div>
      <h2 style={{ textAlign: "center",}}>Product Page</h2>

      <nav style={{ display: "flex", gap: "10px" }}>
        <Link to="phone"href="#" class="link-danger" >Phone</Link>
        <Link to="laptop" href="#" class="link-success" >Laptop</Link>
        <Link to="mobiles" href="#" class="link-info" >Mobiles</Link>
      </nav>
      <Outlet />
    </div>
  );
}