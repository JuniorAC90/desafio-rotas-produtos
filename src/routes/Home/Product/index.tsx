import { Outlet } from "react-router-dom";
import NavProduct from "../../../components/NavProduct";

export default function Product() {
    return (
        <main className="container">
            <NavProduct />
            <Outlet />
        </main>
    )
}