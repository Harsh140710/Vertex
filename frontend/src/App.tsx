import { signInWithPopup } from "firebase/auth";
import { auth, googleProider } from "./config/firebase";
import { login } from "./api/auth/login";

const App = () => {
    const handleLogin = async () => {
        const result = await signInWithPopup(auth, googleProider);
        const token = await result.user.getIdToken();
        const data = await login(token);
        console.log(data);
    };
    return (
        <div className="font-bold text-2xl">
            <button className="border-2 p-2" onClick={handleLogin}>
                Continue With Google
            </button>
        </div>
    );
};

export default App;
