import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import LoadingIndicator from "./LoadingIndicator";
import { registrationSchema } from "../utils/validationSchemas"; 

function RegistrationForm({ route, method }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const name = method === "register" ? "Register" : "Login";

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();

        const result = registrationSchema.safeParse({ username, email, password });
        if (!result.success && result.error && Array.isArray(result.error.errors)) {
            const errorObj = {};
            result.error.errors.forEach(err => {
                errorObj[err.path[0]] = err.message;
            });
            setErrors(errorObj);
            setLoading(false);
            return;
        }
        setErrors({});

        try {
            const res = await api.post(route, { username, email, password });
            if (method === "register") {
                navigate("/login");
            }
        } catch (error) {
            const errorObj = {};
            const data = error.response?.data;
            if (data) {
                if (typeof data === "object") {
                    Object.keys(data).forEach(key => {
                        if (Array.isArray(data[key])) {
                            errorObj[key] = data[key][0];
                        } else if (typeof data[key] === "string") {
                            errorObj[key] = data[key];
                        }
                    });
                } else if (typeof data === "string") {
                    errorObj.general = data;
                }
            } else {
                errorObj.general = error.message || "Request failed";
            }
            setErrors(errorObj);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg p-8 flex flex-col gap-6"
        >
            <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">{name}</h1>
            <input
                className="form-input block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                autoComplete="username"
                required
            />
            {errors.username && <div className="text-red-600 text-sm mt-1">{errors.username}</div>}

            <input
                className="form-input block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                autoComplete="email"
                required
            />
            {errors.email && <div className="text-red-600 text-sm mt-1">{errors.email}</div>}

            <input
                className="form-input block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                autoComplete="new-password"
                required
            />
            {errors.password && <div className="text-red-600 text-sm mt-1">{errors.password}</div>}

            {errors.general && <div className="text-red-600 text-sm mt-1">{errors.general}</div>}

            {loading && <LoadingIndicator />}
            <button
                className="form-button w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold"
                type="submit"
            >
                {name}
            </button>
            <button
                type="button"
                className="w-full bg-gray-200 text-blue-700 py-2 rounded-md hover:bg-gray-300 transition-colors font-semibold mt-2"
                onClick={() => navigate("/login")}
            >
                Login
            </button>
        </form>
    );
}

export default RegistrationForm;