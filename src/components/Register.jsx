
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaLock, FaEnvelope, FaRunning, FaIdCard } from 'react-icons/fa';
import './Styles/Register.css'; // You can reuse similar styles from Login.css

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'player' // Default role
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo purposes, we'll just log the data and redirect
      console.log('Registration data:', formData);
      navigate('/login'); // Redirect to login after successful registration
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-wrapper">
        <div className="register-header">
          <FaRunning className="logo-icon" />
          <h1>Create Your SportPro Account</h1>
          <p>Join our sports management platform</p>
        </div>
        
        <form onSubmit={handleSubmit} className="register-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Password (min 6 characters)"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
            />
          </div>
          
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-group">
            <FaIdCard className="input-icon" />
            <select 
              name="role" 
              value={formData.role} 
              onChange={handleChange}
              className="role-select"
            >
              <option value="player">Player</option>
              <option value="coach">Coach</option>
              {/* <option value="manager">Team Manager</option> */}
              <option value="admin">Administrator</option>
            </select>
          </div>
          
          <button type="submit" disabled={isLoading} className="register-button">
            {isLoading ? 'Registering...' : 'Register'}
          </button>
          
          <div className="login-link">
            Already have an account?  <a href="./Login">Login</a>
            {/* <Link to="./Signup">Login here</Link> */}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;











// // import React, { useEffect, useMemo, useRef, useState } from "react";
// // import "./Styles/Register.css";
// // // import { validateEmail, validateMobile, passwordStrength, validateName } from "./utils/Validators";

// // // import { sendOtp, verifyOtp } from "./Service/otpservice";



// // /**
// //  * Sports Management System - Register Page
// //  * Fields:
// //  * firstName, lastName, email, mobile, role (user/player/coach), password, confirmPassword
// //  * OTP flow: Send OTP -> verify OTP -> allow submit
// //  */
// // export default function Register() {
// //   const [form, setForm] = useState({
// //     firstName: "",
// //     lastName: "",
// //     email: "",
// //     mobile: "",
// //     role: "user",
// //     password: "",
// //     confirmPassword: "",
// //     otp: ""
// //   });

// //   const [errors, setErrors] = useState({});
// //   const [showPwd, setShowPwd] = useState(false);
// //   const [showConfirmPwd, setShowConfirmPwd] = useState(false);

// //   const [otpStatus, setOtpStatus] = useState({
// //     sent: false,
// //     verified: false,
// //     sending: false,
// //     verifying: false,
// //     secondsLeft: 0
// //   });

// //   const timerRef = useRef(null);

// //   useEffect(() => {
// //     return () => {
// //       if (timerRef.current) clearInterval(timerRef.current);
// //     };
// //   }, []);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setForm((f) => ({ ...f, [name]: value }));
// //     setErrors((er) => ({ ...er, [name]: "" }));
// //   };

// //   const strength = useMemo(() => passwordStrength(form.password), [form.password]);

// //   const validateAll = () => {
// //     const newErr = {};
// //     if (!validateName(form.firstName)) newErr.firstName = "Enter a valid first name (letters, min 2).";
// //     if (!validateName(form.lastName)) newErr.lastName = "Enter a valid last name (letters, min 2).";
// //     if (!validateEmail(form.email)) newErr.email = "Enter a valid email address.";
// //     if (!validateMobile(form.mobile)) newErr.mobile = "Enter a valid mobile number (10-15 digits).";
// //     if (!form.role) newErr.role = "Please select a role.";
// //     if (form.password.length < 8) newErr.password = "Password must be at least 8 characters.";
// //     if (form.password !== form.confirmPassword) newErr.confirmPassword = "Passwords do not match.";
// //     if (!otpStatus.verified) newErr.otp = "Complete OTP verification.";
// //     setErrors(newErr);
// //     return Object.keys(newErr).length === 0;
// //   };

// //   const startOtpTimer = (seconds = 60) => {
// //     setOtpStatus((s) => ({ ...s, secondsLeft: seconds }));
// //     if (timerRef.current) clearInterval(timerRef.current);
// //     timerRef.current = setInterval(() => {
// //       setOtpStatus((s) => {
// //         if (s.secondsLeft <= 1) {
// //           clearInterval(timerRef.current);
// //           return { ...s, secondsLeft: 0 };
// //         }
// //         return { ...s, secondsLeft: s.secondsLeft - 1 };
// //       });
// //     }, 1000);
// //   };

// //   const onSendOtp = async () => {
// //     if (!validateEmail(form.email) && !validateMobile(form.mobile)) {
// //       setErrors((er) => ({ ...er, otp: "Provide a valid email or mobile to receive OTP." }));
// //       return;
// //     }
// //     setOtpStatus((s) => ({ ...s, sending: true }));
// //     try {
// //       const dest = validateEmail(form.email) ? form.email : form.mobile;
// //       const channel = validateEmail(form.email) ? "email" : "sms";
// //       await sendOtp(dest, channel);
// //       setOtpStatus((s) => ({
// //         ...s,
// //         sending: false,
// //         sent: true,
// //         verified: false
// //       }));
// //       startOtpTimer(60);
// //     } catch (e) {
// //       console.error(e);
// //       setErrors((er) => ({ ...er, otp: "Failed to send OTP. Try again." }));
// //       setOtpStatus((s) => ({ ...s, sending: false }));
// //     }
// //   };

// //   const onVerifyOtp = async () => {
// //     if (!form.otp || form.otp.length !== 6) {
// //       setErrors((er) => ({ ...er, otp: "Enter the 6-digit OTP." }));
// //       return;
// //     }
// //     setOtpStatus((s) => ({ ...s, verifying: true }));
// //     try {
// //       const ok = await verifyOtp(form.otp);
// //       if (ok) {
// //         setOtpStatus((s) => ({ ...s, verifying: false, verified: true }));
// //         setErrors((er) => ({ ...er, otp: "" }));
// //       } else {
// //         setErrors((er) => ({ ...er, otp: "Incorrect or expired OTP." }));
// //         setOtpStatus((s) => ({ ...s, verifying: false, verified: false }));
// //       }
// //     } catch (e) {
// //       console.error(e);
// //       setErrors((er) => ({ ...er, otp: "Verification failed. Try again." }));
// //       setOtpStatus((s) => ({ ...s, verifying: false }));
// //     }
// //   };

// //   const onSubmit = (e) => {
// //     e.preventDefault();
// //     if (!validateAll()) return;
// //     // Replace with your actual submit logic (API call)
// //     const payload = {
// //       firstName: form.firstName.trim(),
// //       lastName: form.lastName.trim(),
// //       email: form.email.trim(),
// //       mobile: form.mobile.trim(),
// //       role: form.role,
// //       // Never send plain password in real apps; always hash on server over HTTPS.
// //       password: form.password
// //     };
// //     console.log("✅ Registration payload:", payload);
// //     alert("Registered successfully! Check console for payload.");
// //   };

// //   return (
// //     <div className="register-wrapper">
// //       <form className="register-card" onSubmit={onSubmit} noValidate>
// //         <h1 className="title">Sports Management — Register</h1>

// //         <div className="grid">
// //           <div className="field">
// //             <label htmlFor="firstName">First Name</label>
// //             <input
// //               id="firstName"
// //               name="firstName"
// //               type="text"
// //               value={form.firstName}
// //               onChange={handleChange}
// //               autoComplete="given-name"
// //               placeholder="e.g., Virat"
// //               required
// //               aria-invalid={!!errors.firstName}
// //             />
// //             {errors.firstName && <p className="error">{errors.firstName}</p>}
// //           </div>

// //           <div className="field">
// //             <label htmlFor="lastName">Last Name</label>
// //             <input
// //               id="lastName"
// //               name="lastName"
// //               type="text"
// //               value={form.lastName}
// //               onChange={handleChange}
// //               autoComplete="family-name"
// //               placeholder="e.g., Kohli"
// //               required
// //               aria-invalid={!!errors.lastName}
// //             />
// //             {errors.lastName && <p className="error">{errors.lastName}</p>}
// //           </div>

// //           <div className="field">
// //             <label htmlFor="email">Email ID</label>
// //             <input
// //               id="email"
// //               name="email"
// //               type="email"
// //               value={form.email}
// //               onChange={handleChange}
// //               autoComplete="email"
// //               placeholder="e.g., name@example.com"
// //               aria-invalid={!!errors.email}
// //             />
// //             {errors.email && <p className="error">{errors.email}</p>}
// //           </div>

// //           <div className="field">
// //             <label htmlFor="mobile">Mobile No.</label>
// //             <input
// //               id="mobile"
// //               name="mobile"
// //               type="tel"
// //               value={form.mobile}
// //               onChange={handleChange}
// //               autoComplete="tel"
// //               placeholder="e.g., 9876543210"
// //               aria-invalid={!!errors.mobile}
// //             />
// //             {errors.mobile && <p className="error">{errors.mobile}</p>}
// //           </div>

// //           <div className="field">
// //             <label htmlFor="role">Role</label>
// //             <select
// //               id="role"
// //               name="role"
// //               value={form.role}
// //               onChange={handleChange}
// //               aria-invalid={!!errors.role}
// //             >
// //               <option value="user">User</option>
// //               <option value="player">Player</option>
// //               <option value="coach">Coach</option>
// //             </select>
// //             {errors.role && <p className="error">{errors.role}</p>}
// //           </div>
// //         </div>

// //         <div className="otp-row">
// //           <div className="field otp-field">
// //             <label htmlFor="otp">OTP Verification</label>
// //             <div className="otp-actions">
// //               <input
// //                 id="otp"
// //                 name="otp"
// //                 type="text"
// //                 inputMode="numeric"
// //                 pattern="\d{6}"
// //                 value={form.otp}
// //                 onChange={(e) => {
// //                   const v = e.target.value.replace(/\D/g, "").slice(0, 6);
// //                   setForm((f) => ({ ...f, otp: v }));
// //                 }}
// //                 placeholder="Enter 6-digit OTP"
// //                 aria-invalid={!!errors.otp}
// //                 aria-describedby="otpHelp"
// //               />
// //               <button
// //                 type="button"
// //                 className="btn secondary"
// //                 onClick={onSendOtp}
// //                 disabled={otpStatus.sending || otpStatus.secondsLeft > 0}
// //                 aria-live="polite"
// //               >
// //                 {otpStatus.sending
// //                   ? "Sending..."
// //                   : otpStatus.secondsLeft > 0
// //                   ? `Resend in ${otpStatus.secondsLeft}s`
// //                   : "Send OTP"}
// //               </button>
// //               <button
// //                 type="button"
// //                 className="btn outline"
// //                 onClick={onVerifyOtp}
// //                 disabled={!form.otp || otpStatus.verifying || otpStatus.verified}
// //               >
// //                 {otpStatus.verifying ? "Verifying..." : otpStatus.verified ? "Verified ✔" : "Verify"}
// //               </button>
// //             </div>
// //             <small id="otpHelp" className="muted">
// //               Enter OTP sent to your {validateEmail(form.email) ? "email" : "mobile"}.
// //             </small>
// //             {errors.otp && <p className="error">{errors.otp}</p>}
// //           </div>
// //         </div>

// //         <div className="grid">
// //           <div className="field">
// //             <label htmlFor="password">Password</label>
// //             <div className="password-wrap">
// //               <input
// //                 id="password"
// //                 name="password"
// //                 type={showPwd ? "text" : "password"}
// //                 value={form.password}
// //                 onChange={handleChange}
// //                 placeholder="Create a strong password"
// //                 aria-invalid={!!errors.password}
// //                 autoComplete="new-password"
// //               />
// //               <button
// //                 type="button"
// //                 className="toggle"
// //                 aria-label={showPwd ? "Hide password" : "Show password"}
// //                 onClick={() => setShowPwd((s) => !s)}
// //               >
// //                 {showPwd ? "🙈" : "👁️"}
// //               </button>
// //             </div>
// //             <PasswordMeter strength={strength} />
// //             {errors.password && <p className="error">{errors.password}</p>}
// //           </div>

// //           <div className="field">
// //             <label htmlFor="confirmPassword">Confirm Password</label>
// //             <div className="password-wrap">
// //               <input
// //                 id="confirmPassword"
// //                 name="confirmPassword"
// //                 type={showConfirmPwd ? "text" : "password"}
// //                 value={form.confirmPassword}
// //                 onChange={handleChange}
// //                 placeholder="Re-enter password"
// //                 aria-invalid={!!errors.confirmPassword}
// //                 autoComplete="new-password"
// //               />
// //               <button
// //                 type="button"
// //                 className="toggle"
// //                 aria-label={showConfirmPwd ? "Hide password" : "Show password"}
// //                 onClick={() => setShowConfirmPwd((s) => !s)}
// //               >
// //                 {showConfirmPwd ? "🙈" : "👁️"}
// //               </button>
// //             </div>
// //             {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
// //           </div>
// //         </div>

// //         <button type="submit" className="btn primary wide">
// //           Create Account
// //         </button>

// //         <p className="tos">
// //           By registering, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.
// //         </p>
// //       </form>
// //     </div>
// //   );
// // }

// // function PasswordMeter({ strength }) {
// //   return (
// //     <div className="pwd-meter" aria-live="polite">
// //       <div className={`bar ${strength.level >= 1 ? "ok" : ""}`} />
// //       <div className={`bar ${strength.level >= 2 ? "ok" : ""}`} />
// //       <div className={`bar ${strength.level >= 3 ? "ok" : ""}`} />
// //       <div className={`bar ${strength.level >= 4 ? "ok" : ""}`} />
// //       <span className={`label level-${strength.level}`}>{strength.label}</span>
// //       <ul className="hints">
// //         <li className={strength.hasLength ? "ok" : ""}>8+ chars</li>
// //         <li className={strength.hasUpper ? "ok" : ""}>Uppercase</li>
// //         <li className={strength.hasNumber ? "ok" : ""}>Number</li>
// //         <li className={strength.hasSpecial ? "ok" : ""}>Special</li>
// //       </ul>
// //     </div>
// //   );
// // }



