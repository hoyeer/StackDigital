import { LoginForm } from "@/components/login-form"

export function Login() {
  return (
            <div 
              className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('/background.png')",
                backgroundColor: "#000000"
              }}
            >
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm />
      </div>
    </div>
  )
}

