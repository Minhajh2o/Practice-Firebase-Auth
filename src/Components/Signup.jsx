import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth } from "../firebase.init";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const [wrongPassword, setWrongPassword] = useState(false);
  const [regexError, setRegexError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [userCreated, setUserCreated] = useState(false);

  const handleSignup = (event) => {
    event.preventDefault();
    // Handle signup logic here
    console.log("Signup button clicked");
    const email = event.target.email.value;
    const password = event.target.password.value;
    const confirmPassword = event.target.confirmPassword.value;
    const checkbox = event.target.checkbox.checked;

    // reset previous error states
    setWrongPassword(false);
    setRegexError(false);
    setErrorMessage("");

    if (password !== confirmPassword) {
      setWrongPassword(true);
      return;
    }

    if (
      !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(
        password
      )
    ) {
      setRegexError(true);
      return;
    }

    if (!checkbox) {
      setErrorMessage("Please accept our terms and conditions");
      return;
    }

    // create user
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        const user = result.user;
        setUserCreated(true);
        sendEmailVerification(auth.currentUser).then(() => {
          // Email verification sent!
          console.log("Email verification sent!");
          // ...
        });
        console.log(user);
      })
      .catch((error) => {
        setErrorMessage(error.message);
        console.log(error.message);
      });

    if (userCreated) {
      alert("User created successfully");
    }
  };

  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row">
          <div className="text-center lg:text-left w-1/2">
            <h1 className="text-5xl font-bold">Signup Now!</h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
              excepturi exercitationem quasi. In deleniti eaque aut repudiandae
              et a id nisi.
            </p>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleSignup} className="fieldset">
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Create Password</label>
                <div className="relative">
                  <input
                    required
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className="input"
                    placeholder="Password"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-8 top-1/2 transform -translate-y-1/2 z-10"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                <label className="label">Confirm Password</label>
                <div className="relative">
                  <input
                    required
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    className="input"
                    placeholder="Password"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-8 top-1/2 transform -translate-y-1/2 z-10"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {wrongPassword && (
                  <p className="text-red-500">Passwords do not match</p>
                )}
                {regexError && (
                  <p className="text-red-500">
                    Password must be at least 6 characters long and contain at
                    least one letter, one number, and one special character.
                  </p>
                )}
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <label className="label">
                  <input
                    name="checkbox"
                    type="checkbox"
                    className="checkbox checkbox-sm"
                  />
                  Accept terms and conditions
                </label>
                <button className="btn btn-neutral mt-4">Signup</button>
                {errorMessage && (
                  <p className="text-red-500 mt-2">{errorMessage}</p>
                )}
                <div className="mt-4">
                  <span>Already have an account?</span>
                  <a className="link link-hover ml-2" href="/login">
                    Login
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
