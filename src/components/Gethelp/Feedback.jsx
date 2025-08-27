// import { useState } from 'react';
// import { FaStar, FaRegStar } from 'react-icons/fa';

// const FeedbackForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     rating: 0,
//     comments: '',
//     feedbackType: 'general'
//   });
  
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState(null);
//   const [hoverRating, setHoverRating] = useState(0);

//   const feedbackTypes = [
//     { value: 'general', label: 'General Feedback' },
//     { value: 'bug', label: 'Bug Report' },
//     { value: 'feature', label: 'Feature Request' },
//     { value: 'complaint', label: 'Complaint' }
//   ];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value
//     });
    
//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors({
//         ...errors,
//         [name]: null
//       });
//     }
//   };

//   const handleRatingChange = (rating) => {
//     setFormData({
//       ...formData,
//       rating
//     });
    
//     if (errors.rating) {
//       setErrors({
//         ...errors,
//         rating: null
//       });
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!formData.name.trim()) {
//       newErrors.name = 'Name is required';
//     }
    
//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email';
//     }
    
//     if (formData.rating === 0) {
//       newErrors.rating = 'Please provide a rating';
//     }
    
//     if (!formData.comments.trim()) {
//       newErrors.comments = 'Feedback comments are required';
//     } else if (formData.comments.trim().length < 10) {
//       newErrors.comments = 'Please provide more detailed feedback';
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;
    
//     setIsSubmitting(true);
//     setSubmitStatus(null);
    
//     try {
//       // Using Formspree as a free backend for form submissions
//       // Replace with your actual endpoint
//       const response = await fetch('https://formspree.io/f/myyqzdqp', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           name: formData.name,
//           email: formData.email,
//           rating: formData.rating,
//           feedbackType: formData.feedbackType,
//           comments: formData.comments,
//           timestamp: new Date().toISOString()
//         }),
//       });
      
//       if (response.ok) {
//         setSubmitStatus('success');
//         setFormData({
//           name: '',
//           email: '',
//           rating: 0,
//           comments: '',
//           feedbackType: 'general'
//         });
//       } else {
//         const errorData = await response.json();
//         setSubmitStatus('error');
//         console.error('Form submission error:', errorData);
//       }
//     } catch (error) {
//       setSubmitStatus('error');
//       console.error('Network error:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="feedback-form">
//       <h2>Share Your Feedback</h2>
//       <p>We value your opinion! Please take a moment to let us know how we're doing.</p>
      
//       {submitStatus === 'success' && (
//         <div className="alert success">
//           Thank you for your feedback! We appreciate you taking the time to help us improve.
//         </div>
//       )}
      
//       {submitStatus === 'error' && (
//         <div className="alert error">
//           There was an error submitting your feedback. Please try again later or contact us directly.
//         </div>
//       )}
      
//       <form onSubmit={handleSubmit} noValidate>
//         <div className="form-group">
//           <label htmlFor="name">Your Name*</label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             className={errors.name ? 'error' : ''}
//             disabled={isSubmitting}
//             placeholder="Enter your name"
//           />
//           {errors.name && <span className="error-message">{errors.name}</span>}
//         </div>
        
//         <div className="form-group">
//           <label htmlFor="email">Email Address*</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             className={errors.email ? 'error' : ''}
//             disabled={isSubmitting}
//             placeholder="Enter your email"
//           />
//           {errors.email && <span className="error-message">{errors.email}</span>}
//         </div>
        
//         <div className="form-group">
//           <label>Feedback Type*</label>
//           <div className="radio-group">
//             {feedbackTypes.map((type) => (
//               <label key={type.value} className="radio-option">
//                 <input
//                   type="radio"
//                   name="feedbackType"
//                   value={type.value}
//                   checked={formData.feedbackType === type.value}
//                   onChange={handleChange}
//                   disabled={isSubmitting}
//                 />
//                 <span>{type.label}</span>
//               </label>
//             ))}
//           </div>
//         </div>
        
//         <div className="form-group">
//           <label>Rating*</label>
//           <div className="rating-stars">
//             {[1, 2, 3, 4, 5].map((star) => (
//               <span
//                 key={star}
//                 className="star"
//                 onMouseEnter={() => setHoverRating(star)}
//                 onMouseLeave={() => setHoverRating(0)}
//                 onClick={() => handleRatingChange(star)}
//               >
//                 {(hoverRating || formData.rating) >= star ? (
//                   <FaStar className="filled" />
//                 ) : (
//                   <FaRegStar className="empty" />
//                 )}
//               </span>
//             ))}
//           </div>
//           {errors.rating && <span className="error-message">{errors.rating}</span>}
//           <div className="rating-labels">
//             <span>Poor</span>
//             <span>Excellent</span>
//           </div>
//         </div>
        
//         <div className="form-group">
//           <label htmlFor="comments">Your Feedback*</label>
//           <textarea
//             id="comments"
//             name="comments"
//             value={formData.comments}
//             onChange={handleChange}
//             rows="5"
//             className={errors.comments ? 'error' : ''}
//             disabled={isSubmitting}
//             placeholder="Please share your detailed feedback..."
//           />
//           {errors.comments && <span className="error-message">{errors.comments}</span>}
//         </div>
        
//         <button 
//           type="submit" 
//           disabled={isSubmitting}
//           aria-busy={isSubmitting}
//           className="submit-btn"
//         >
//           {isSubmitting ? (
//             <>
//               <span className="spinner"></span> Submitting...
//             </>
//           ) : (
//             'Submit Feedback'
//           )}
//         </button>
//       </form>
      
//       <style jsx>{`
//         .feedback-form {
//           max-width: 700px;
//           margin: 0 auto;
//           padding: 2rem;
//           background: #fff;
//           border-radius: 8px;
//           box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
//         }
        
//         h2 {
//           margin-bottom: 1rem;
//           color: #2c3e50;
//           text-align: center;
//         }
        
//         p {
//           margin-bottom: 2rem;
//           color: #7f8c8d;
//           text-align: center;
//         }
        
//         .form-group {
//           margin-bottom: 1.5rem;
//         }
        
//         label {
//           display: block;
//           margin-bottom: 0.5rem;
//           font-weight: 600;
//           color: #34495e;
//         }
        
//         input, textarea, select {
//           width: 100%;
//           padding: 0.75rem;
//           border: 1px solid #ddd;
//           border-radius: 4px;
//           font-size: 1rem;
//           transition: all 0.3s ease;
//         }
        
//         input:focus, textarea:focus, select:focus {
//           outline: none;
//           border-color: #3498db;
//           box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
//         }
        
//         textarea {
//           resize: vertical;
//           min-height: 120px;
//         }
        
//         input.error, textarea.error, select.error {
//           border-color: #e74c3c;
//         }
        
//         .error-message {
//           color: #e74c3c;
//           font-size: 0.875rem;
//           margin-top: 0.25rem;
//           display: block;
//         }
        
//         .radio-group {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 1rem;
//           margin-top: 0.5rem;
//         }
        
//         .radio-option {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           cursor: pointer;
//         }
        
//         .radio-option input {
//           width: auto;
//           margin: 0;
//         }
        
//         .rating-stars {
//           display: flex;
//           gap: 0.5rem;
//           margin: 0.5rem 0;
//         }
        
//         .star {
//           font-size: 1.5rem;
//           color: #f1c40f;
//           cursor: pointer;
//           transition: transform 0.2s;
//         }
        
//         .star:hover {
//           transform: scale(1.2);
//         }
        
//         .filled {
//           color: #f1c40f;
//         }
        
//         .empty {
//           color: #bdc3c7;
//         }
        
//         .rating-labels {
//           display: flex;
//           justify-content: space-between;
//           color: #7f8c8d;
//           font-size: 0.875rem;
//         }
        
//         .submit-btn {
//           background-color: #3498db;
//           color: white;
//           padding: 0.75rem 1.5rem;
//           border: none;
//           border-radius: 4px;
//           cursor: pointer;
//           font-size: 1rem;
//           width: 100%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 0.5rem;
//           transition: background-color 0.3s;
//           margin-top: 1rem;
//         }
        
//         .submit-btn:hover {
//           background-color: #2980b9;
//         }
        
//         .submit-btn:disabled {
//           background-color: #bdc3c7;
//           cursor: not-allowed;
//         }
        
//         .spinner {
//           display: inline-block;
//           width: 1rem;
//           height: 1rem;
//           border: 2px solid rgba(255,255,255,0.3);
//           border-radius: 50%;
//           border-top-color: white;
//           animation: spin 1s ease-in-out infinite;
//         }
        
//         @keyframes spin {
//           to { transform: rotate(360deg); }
//         }
        
//         .alert {
//           padding: 1rem;
//           margin-bottom: 1.5rem;
//           border-radius: 4px;
//           font-size: 0.9rem;
//         }
        
//         .success {
//           background-color: #d5f5e3;
//           color: #27ae60;
//           border: 1px solid #a3e4d7;
//         }
        
//         .error {
//           background-color: #fadbd8;
//           color: #e74c3c;
//           border: 1px solid #f5b7b1;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default FeedbackForm;


















import React, { useState } from 'react';

const FeedbackForm = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sport: '',
    rating: 0,
    feedbackType: 'general',
    comments: '',
    contactPermission: false
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  // Form handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Validate form
  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.sport) newErrors.sport = 'Please select a sport';
    if (formData.rating === 0) newErrors.rating = 'Please rate our system';
    if (!formData.comments.trim()) newErrors.comments = 'Feedback is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      // In a real application, you would send the data to your backend
      console.log('Feedback submitted:', formData);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        sport: '',
        rating: 0,
        feedbackType: 'general',
        comments: '',
        contactPermission: false
      });
      
      setIsSubmitted(true);
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  // Star rating handler
  const handleRatingClick = (rating) => {
    setFormData({ ...formData, rating });
  };

  // Sports options
  const sports = [
    'Football', 'Basketball', 'Baseball', 'Soccer', 'Tennis', 
    'Golf', 'Swimming', 'Track & Field', 'Volleyball', 'Other'
  ];

  // Feedback types
  const feedbackTypes = [
    { id: 'general', label: 'General Feedback' },
    { id: 'bug', label: 'Bug Report' },
    { id: 'feature', label: 'Feature Request' },
    { id: 'coaching', label: 'Coaching Feedback' },
    { id: 'event', label: 'Event Management' }
  ];

  // Inline CSS styles
  const styles = {
    container: {
      maxWidth: '800px',
      margin: '40px auto',
      padding: '30px',
      borderRadius: '12px',
      backgroundColor: '#f8f9fa',
      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.12)',
      fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", sans-serif'
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px',
      color: '#1a3a5f'
    },
    title: {
      fontSize: '32px',
      fontWeight: '700',
      marginBottom: '10px',
      background: 'linear-gradient(135deg, #1a3a5f 0%, #4a8fe7 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      display: 'inline-block'
    },
    subtitle: {
      fontSize: '18px',
      color: '#5a6268',
      marginBottom: '5px'
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '10px',
      padding: '30px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
    },
    successMessage: {
      backgroundColor: '#d4edda',
      color: '#155724',
      padding: '15px',
      borderRadius: '8px',
      marginBottom: '25px',
      textAlign: 'center',
      fontSize: '16px',
      fontWeight: '500'
    },
    formGroup: {
      marginBottom: '25px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '600',
      color: '#343a40',
      fontSize: '16px'
    },
    required: {
      color: '#dc3545'
    },
    input: {
      width: '100%',
      padding: '12px 15px',
      border: '1px solid #ced4da',
      borderRadius: '6px',
      fontSize: '16px',
      transition: 'border-color 0.2s, box-shadow 0.2s',
      boxSizing: 'border-box'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#80bdff',
      boxShadow: '0 0 0 0.2rem rgba(0, 123, 255, 0.25)'
    },
    inputError: {
      borderColor: '#dc3545'
    },
    errorText: {
      color: '#dc3545',
      fontSize: '14px',
      marginTop: '6px'
    },
    select: {
      width: '100%',
      padding: '12px 15px',
      border: '1px solid #ced4da',
      borderRadius: '6px',
      fontSize: '16px',
      backgroundColor: '#fff',
      cursor: 'pointer',
      appearance: 'none',
      backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 1rem center',
      backgroundSize: '1em'
    },
    radioGroup: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '15px',
      marginTop: '8px'
    },
    radioOption: {
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer'
    },
    radioInput: {
      margin: '0',
      marginRight: '8px',
      width: '18px',
      height: '18px',
      cursor: 'pointer'
    },
    textarea: {
      width: '100%',
      minHeight: '150px',
      padding: '12px 15px',
      border: '1px solid #ced4da',
      borderRadius: '6px',
      fontSize: '16px',
      resize: 'vertical'
    },
    ratingContainer: {
      display: 'flex',
      justifyContent: 'center',
      margin: '20px 0'
    },
    star: {
      fontSize: '40px',
      color: '#e4e5e9',
      cursor: 'pointer',
      transition: 'color 0.2s'
    },
    starFilled: {
      color: '#ffc107'
    },
    checkboxContainer: {
      display: 'flex',
      alignItems: 'center',
      marginTop: '20px'
    },
    checkbox: {
      marginRight: '10px',
      width: '20px',
      height: '20px',
      cursor: 'pointer'
    },
    button: {
      width: '100%',
      padding: '14px 20px',
      backgroundColor: '#1a3a5f',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '18px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background-color 0.3s, transform 0.2s',
      marginTop: '20px'
    },
    buttonHover: {
      backgroundColor: '#152b47',
      transform: 'translateY(-2px)'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Sports Management Feedback</h1>
        <p style={styles.subtitle}>Help us improve your sports management experience</p>
      </div>
      
      <div style={styles.card}>
        {isSubmitted && (
          <div style={styles.successMessage}>
            Thank you for your valuable feedback! We'll use it to enhance our sports management system.
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Full Name <span style={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{
                ...styles.input,
                ...(errors.name ? styles.inputError : {}),
                ':focus': styles.inputFocus
              }}
              placeholder="Enter your name"
            />
            {errors.name && <p style={styles.errorText}>{errors.name}</p>}
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Email Address <span style={styles.required}>*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{
                ...styles.input,
                ...(errors.email ? styles.inputError : {}),
                ':focus': styles.inputFocus
              }}
              placeholder="Enter your email"
            />
            {errors.email && <p style={styles.errorText}>{errors.email}</p>}
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Sport/Activity <span style={styles.required}>*</span>
            </label>
            <select
              name="sport"
              value={formData.sport}
              onChange={handleChange}
              style={{
                ...styles.select,
                ...(errors.sport ? styles.inputError : {})
              }}
            >
              <option value="">Select your sport</option>
              {sports.map((sport) => (
                <option key={sport} value={sport}>{sport}</option>
              ))}
            </select>
            {errors.sport && <p style={styles.errorText}>{errors.sport}</p>}
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Feedback Type
            </label>
            <div style={styles.radioGroup}>
              {feedbackTypes.map((type) => (
                <div key={type.id} style={styles.radioOption}>
                  <input
                    type="radio"
                    id={type.id}
                    name="feedbackType"
                    value={type.id}
                    checked={formData.feedbackType === type.id}
                    onChange={handleChange}
                    style={styles.radioInput}
                  />
                  <label htmlFor={type.id}>{type.label}</label>
                </div>
              ))}
            </div>
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Rate Our System <span style={styles.required}>*</span>
            </label>
            <div style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  style={{
                    ...styles.star,
                    ...((star <= formData.rating || star <= hoverRating) ? styles.starFilled : {})
                  }}
                  onClick={() => handleRatingClick(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  ★
                </span>
              ))}
            </div>
            {errors.rating && <p style={{ ...styles.errorText, textAlign: 'center' }}>{errors.rating}</p>}
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Your Feedback <span style={styles.required}>*</span>
            </label>
            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              style={{
                ...styles.textarea,
                ...(errors.comments ? styles.inputError : {}),
                ':focus': styles.inputFocus
              }}
              placeholder="Tell us about your experience, suggestions, or issues..."
            ></textarea>
            {errors.comments && <p style={styles.errorText}>{errors.comments}</p>}
          </div>
          
          <div style={styles.checkboxContainer}>
            <input
              type="checkbox"
              name="contactPermission"
              checked={formData.contactPermission}
              onChange={handleChange}
              style={styles.checkbox}
              id="contactPermission"
            />
            <label htmlFor="contactPermission">
              I give permission to contact me regarding my feedback
            </label>
          </div>
          
          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = styles.buttonHover.backgroundColor;
              e.currentTarget.style.transform = styles.buttonHover.transform;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = styles.button.backgroundColor;
              e.currentTarget.style.transform = 'none';
            }}
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;