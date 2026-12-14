import { Navigate, Outlet } from "react-router-dom";

export function Protected(){
    const token = localStorage.getItem("token")

    return token ? <Outlet />: <Navigate to="/login" replace />
}
