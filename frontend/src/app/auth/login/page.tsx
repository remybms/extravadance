"use client"

import Input from "@/components/input/input";
import style from "./login.module.css"
import React from "react";
import Button from "@/components/button/button";
import Link from "next/link";
import api from "../../../../AuthContext/axios";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function Login() {

    const router = useRouter()

    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [error, setError] = React.useState<string | null>(null)

    const connectUser = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)
        const payload = { email, password }
        try {
            const response = await api.post('/auth/login', payload)

            Cookies.set("token", response.data.accessToken, {
                expires: 7,
                sameSite: "lax",
                secure: process.env.NODE_ENV === "production",
                path: "/",
            })

            router.push("/")
        } catch (err) {
            setError("L'adresse mail ou le mot de passe sont incorrect")
        }
    }

    return (
        <main className={style.page}>
            <div className={style.card}>
                <h1 className={style.title}>Connexion</h1>
                <p className={style.subtitle}>Accédez à votre espace adhérent.</p>
                <form className={style.form} onSubmit={connectUser}>
                    <Input
                        id="connexion-email"
                        label="Adresse e-mail"
                        type="email"
                        placeholder="nom@exemple.fr"
                        value={email}
                        onChange={(evenement) => {
                            setEmail(evenement.target.value);
                        }} required />
                    <Input
                        id="connexion-password"
                        label="Mot de passe"
                        type="password"
                        placeholder="********"
                        value={password}
                        onChange={(evenement) => {
                            setPassword(evenement.target.value);
                        }} required />
                    {error && <p role="alert">{error}</p>}
                    <Link href="/" className={style.link}>Mot de passe oublié ?</Link>
                    <Button type="submit" variation="primary">Se connecter</Button>
                </form>
            </div>
        </main>
    )
}