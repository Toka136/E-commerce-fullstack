import { loginInputT } from "../types/loginType";

export const Login = async (data: loginInputT) => {

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: data.email,
            password: data.password
        }),
        credentials: "include"
    });

    const result = await res.json();
    if (!res.ok) {
        throw new Error(result?.message || "Login failed due to server error");
    }

    return result;
};