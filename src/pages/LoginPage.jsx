import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function LoginPage () {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const { signin, signinDemo, errors: signinErrors, isAuthenticated } = useAuth();
  const [entrandoDemo, setEntrandoDemo] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const onSubmits = handleSubmit((data) => {
    signin(data);
  })

  const entrarComoDemo = async () => {
    setEntrandoDemo(true);
    await signinDemo();
    setEntrandoDemo(false);
  }

  useEffect(() => {
    if(isAuthenticated) navigate('/tasks');
  },[isAuthenticated])

  return (
    <div className="flex h-[calc(100vh-100px)] items-center justify-center p-4">
      <div className="bg-zinc-800 w-full max-w-md p-6 sm:p-10 rounded-md shadow-xl border border-zinc-700">
        {
          signinErrors.map((error, i) => (
            <div className='bg-red-500 text-white p-4 rounded-md my-2 text-center' key={i}>
              {error}
            </div>
          ))
        }

        <h1 className="text-2xl font-bold my-2">Iniciar sesión</h1>
        <form onSubmit={onSubmits}>
          <input type="email" {...register("email", { required: true })}
            className={`w-full border bg-zinc-700  text-white px-4 py-6 rounded-md my-2
            ${errors.email && "border-red-500 text-red-500 placeholder-red-500"} `}
            placeholder={errors.email ? 'Se requiere un correo electrónico' : 'Correo electrónico'}
          />

          <div className="relative">
            <input type={showPassword ? "text" : "password"} {...register("password", { required: true })}
              className={`w-full border bg-zinc-700 text-white px-4 py-6 rounded-md my-2 pr-12
              ${errors.password ? "border-red-500 text-red-500 placeholder-red-500" : "border-zinc-700"} `}
              placeholder={errors.password ? 'Se requiere una contraseña' : 'Contraseña'}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button type="submit" className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-4 rounded-md my-2 transition-colors'>Iniciar sesión</button>
        </form>
        <button
          type="button"
          onClick={entrarComoDemo}
          disabled={entrandoDemo}
          className='w-full border border-zinc-500 hover:border-zinc-300 text-zinc-200 hover:text-white px-4 py-4 rounded-md mb-4 transition-colors disabled:opacity-60'
        >
          {entrandoDemo ? 'Entrando…' : 'Entrar como demo'}
        </button>
        <p className="text-zinc-500 flex gap-x-1 justify-center">
          ¿No tienes una cuenta?
          <Link to='/register' className="text-sky-500 hover:text-sky-700">Regístrate</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
