import { Outlet } from "react-router-dom";
import { Icon } from "@iconify/react";

export default function AuthLayout() {
    return (
        <main className="h-screen grid grid-cols-2">
            <div className="bg-[linear-gradient(135deg,hsl(217,91%,50%)_0%,hsl(199,89%,48%)_50%,hsl(187,72%,48%)_100%)] flex flex-col items-center justify-center gap-5">
                <div className="bg-primary-foreground/20 w-24 h-24 flex items-center justify-center rounded-[20px] text-white text-[3em]">
                    <Icon icon={"ph:graduation-cap-bold"} />
                </div>
                <h1 className="text-center font-bold leading-[1.2em] text-white text-[2.7em]">Système de Gestion <br /> Universitaire</h1>
                <p className="text-center font-medium leading-[1.4em] text-white ">Plateforme numérique intégrée pour la gestion complète et efficace <br /> des établissements universitaires</p>
                <div>
                    <div className="mt-12 grid grid-cols-2 gap-6">
                        {[
                        { label: "Étudiants", value: "15,000+" },
                        { label: "Personnel", value: "800+" },
                        { label: "Facultés", value: "12" },
                        { label: "Programmes", value: "45+" },
                        ].map((stat) => (
                        <div key={stat.label} className="text-center p-4 bg-primary-foreground/10 rounded-xl backdrop-blur-sm text-white">
                            <div className="font-display text-2xl font-bold">{stat.value}</div>
                            <div className="text-sm text-primary-foreground/70">{stat.label}</div>
                        </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="max-w-full p-10 flex flex-col gap-8 justify-center bg-blue-100/50 flex items-center justify-center">
                <div className="shadow border w-[480px] rounded-[10px] p-5 bg-white">
                    <Outlet />
                </div>
                <p className="font-semibold text-[0.9em]">© 2025 Université Numérique. Tous droits réservés</p>
            </div>
        </main>
    )
}