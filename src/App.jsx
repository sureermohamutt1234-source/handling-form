
import { useState } from "react";
import "./App.css";

function App() {
  // Manage form data
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    gender: "",
    course: "",
    agree: false
  });

  // Store submitted data
  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  }

  // Handle form submission
  function handleSubmit(event) {
    event.preventDefault();

    setSubmittedData(formData);
  }

  return (
    <div className="container">
      <div className="form-card">
        <h1>Registration Form</h1>
        <p>Enter your information below</p>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
            />
          </div>

          {/* Select Dropdown */}
          <div className="form-group">
            <label>Select Course</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
            >
              <option value="">Choose a course</option>
              <option value="React">React</option>
              <option value="Java">Java</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Python">Python</option>
            </select>
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Checkbox */}
          <div className="checkbox-group">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              required
            />
            <label>I agree to the terms and conditions</label>
          </div>

          {/* Submit */}
          <button type="submit">
            Submit Form
          </button>

        </form>

        {/* Display Submitted Data */}
        {submittedData && (
          <div className="result">
            <h2>Submitted Information</h2>

            <p><strong>Username:</strong> {submittedData.username}</p>
            <p><strong>Email:</strong> {submittedData.email}</p>
            <p><strong>Password:</strong> {submittedData.password}</p>
            <p><strong>Course:</strong> {submittedData.course}</p>
            <p><strong>Gender:</strong> {submittedData.gender}</p>
            <p>
              <strong>Agreement:</strong>{" "}
              {submittedData.agree ? "Accepted" : "Not Accepted"}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
