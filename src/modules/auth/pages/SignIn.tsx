import { Label } from "@/components/ui/label";
import { Controller, useForm } from "react-hook-form";
import type { LoginModel } from "../models";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Link, useNavigate } from "react-router-dom";

export default function SignIn() {

    const {
        control,
        formState: { errors },
        reset,
        handleSubmit,
    } = useForm<LoginModel>();

    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center gap-10">
            <div className="text-center">
                <h4 className="font-bold text-[1.5em]">Connexion</h4>
                <p className="text-center text-[0.9em] font-semibold text-gray-600">Entrez vos identifiants pour acceder à l'espace</p>
            </div>
            <form action="" className="flex flex-col gap-6 w-full">
                <div className="">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="quantity" className="text-right font-bold">
                            Nom d'utilisateur *
                        </Label>
                        <Controller
                            control={control}
                            name="username"
                            rules={{
                                required: "Username is required",
                            }}
                            render={({ field }) =>(
                                <Input
                                    id="username"
                                    placeholder='Username'
                                    {...field}
                                    className=""
                                />
                            )}
                        />
                    </div>
                    {errors?.username &&(
                        <p className="text-red-600 text-[0.8em]">{errors?.username?.message}</p>
                    )}
                </div>
                <div className="">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="quantity" className="text-right font-bold">
                            Mot de passe *
                        </Label>
                        <Controller
                            control={control}
                            name="password"
                            rules={{
                                required: "Password is required",
                            }}
                            render={({ field }) =>(
                                <Input
                                    id="password"
                                    placeholder='Mot de passe'
                                    {...field}
                                    className=""
                                />
                            )}
                        />
                    </div>
                    {errors?.password &&(
                        <p className="text-red-600 text-[0.8em]">{errors?.password?.message}</p>
                    )}
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Checkbox id="terms" className="" />
                        <Label htmlFor="terms">Se souvenir de moi</Label>
                    </div>
                    <Link to="#" className="text-sm font-medium text-blue-600 hover:underline">
                        Mot de passe oublié ?
                    </Link>
                </div>
                <button onClick={() => navigate("/modules")} className="h-10 bg-[#0B5ED7] rounded-md font-semibold text-white">
                    Connexion
                </button>
                <div className="border-t w-full"></div>
                <p className="text-center text-sm">
                    Pas encore de compte ?{" "}
                    <Link to="#" className="font-medium text-blue-600 hover:underline">
                        Créez-en un
                    </Link>
                </p>
            </form>
        </div>
    )
}