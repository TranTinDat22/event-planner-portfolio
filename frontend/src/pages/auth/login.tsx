import FormLogin from "@/components/auth/login/LoginForm";
import Page_Ribbon from "@/assets/Page_Ribbon.png";
export default function Login() {
    return (
        <div className="relative min-h-screen bg-blue-50 flex items-center justify-center overflow-hidden">
            {/* Centered login form */}
            <div className="flex justify-center items-center z-10 w-full">
                <FormLogin />
            </div>

            {/* Decorative ribbon at bottom */}
            <img
                src={Page_Ribbon}
                alt="Decorative wave ribbon"
                className="absolute bottom-0 w-full object-cover pointer-events-none select-none z-0"
            />
        </div>
    );
}
