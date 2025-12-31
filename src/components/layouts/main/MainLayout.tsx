import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <main>
            Here is the main layout
            <Outlet />
        </main>
    )
}