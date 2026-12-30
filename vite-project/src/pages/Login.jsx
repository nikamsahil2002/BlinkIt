import { useState } from 'react'
import toast from 'react-hot-toast';
import banner from '../assets/blinkit-banner-2.webp'
import './Login.css'
import Spinner from '../components/Spinner';
import { FaEyeSlash, FaEye } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const Login = () => {
  const[email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async(e)=>{
    e.preventDefault();
    setLoading(true);
    
    fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      return data;
    })
    .then(async (data) => {
      localStorage.setItem('token', data.token);
      setUser(data.user);
      navigate("/"); 
    })
    .catch((error)=> {
      console.log(error);
      toast.error(error.message || 'Something went wrong');
      setLoading(false);
    });
  }
  return (
    <div className='login'>
      <div className='bannerImage'>  
        <img className='bannerImage1' src={banner} alt="Logo" />
      </div>
      <div className='form-parent'>
          <p className='heading'>Welcome to Blinkit</p>
          <p className='sub-heading'>Log in to your account</p>
          <div className='rightSide' >
            <form className='form' onSubmit={handleSubmit}>
              <label className='required'>
                Email
              </label>
              <input 
                type="text" 
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
                placeholder="Enter your e-mail"
                required
                className='form-input'
              />
              <label className='required'>
                Password
              </label>
              <div className="password-container">
                <input 
                  type={showPassword ? "text" : "password"}
                  onChange={(e)=> setPassword(e.target.value)}
                  value={password}
                  placeholder="Enter your password"
                  className='form-input'
                />
                <span
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              <div className='footer-feilds'>
                <div className='remember-me'><input type='checkbox' /><p>Remember me</p></div>
                <p>Forgot Password?</p>
              </div>
              <button className='button' type="submit" disabled={loading}>
                {loading ? <Spinner loading={loading}/> : "Sign In"}
              </button>
            </form>
          </div>
      </div>
    </div>
  )
}

export default Login
