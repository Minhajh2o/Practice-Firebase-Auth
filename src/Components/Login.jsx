import{createUserWithEmailAndPassword} from 'firebase/auth'
import { auth } from "../firebase.init";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useState } from 'react';

const Login = () => {
  // const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const handleLogin = (event) => {
    event.preventDefault();
    // Handle login logic here
    console.log("Login button clicked");
    const email = event.target.email.value;
    const password = event.target.password.value;

    // create user
    createUserWithEmailAndPassword(auth, email, password)
    .then(result =>{
      const user = result.user;
      console.log(user);
    })
    .catch((error) => {
    console.log(error.message);
  });
}

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left w-1/2">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleLogin} className="fieldset">
              <label className="label">Email</label>
              <input
                required
                name="email"
                type="email"
                className="input"
                placeholder="Email"
              />
                <label className="label">Password</label>
              <div className='relative'>
              <input
                required
                name="password"
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder="Password"
              />
              <span onClick={() => setShowPassword(!showPassword)} className='absolute right-8 top-1/2 transform -translate-y-1/2'>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
              </div>
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral mt-4">
                Login
              </button>
              <div className="mt-4">
                <span>Don't have an account?</span>
                <a className="link link-hover ml-2" href="/signup">
                  Signup
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
