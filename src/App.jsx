
import { useState } from "react";
import "./App.css";
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    gender: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    course: "",
    branch: "",
    prev: "",
    percentage: "",
    email: "",
    declare: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) return toast("Please enter Full Name");
    if (!formData.dob) return toast("Please select Date of Birth");
    if (!formData.gender) return toast("Please select Gender");
    if (!formData.phone.trim()) return toast("Please enter Phone number");
    if (!/^[6-9]\d{9}$/.test(formData.phone))
      return toast("Enter valid 10-digit mobile number");


    if (!formData.address.trim()) return toast("Please enter Address");
    if (!formData.city.trim()) return toast("Please enter City");
    if (!formData.state) return toast("Please select State");
     if (!formData.pincode.trim())
      return toast("Please enter Pincode");
    if (formData.pincode.length !== 6)
      return toast("Enter valid 6-digit Pincode");

    if (!formData.course) return toast("Please select Course");
    if (formData.course === "BTECH" && !formData.branch)
      return toast("Please select Branch");

    if (!formData.prev.trim())
      return toast("Please enter Previous Qualification");
     if (!formData.percentage.trim())
      return toast("Please enter percentage");

    if (formData.percentage < 0 || formData.percentage > 100)
      return toast("Enter valid Percentage");
     if (!formData.email.trim())
      return toast("Please enter Email");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email))
      return toast("Enter valid Email");

    if (!formData.declare)
      return toast("Please accept the declaration");

    // Save to localStorage
    const students =
      JSON.parse(localStorage.getItem("studentsList")) || [];
    students.push(formData);
    localStorage.setItem("studentsList", JSON.stringify(students));

    alert("Form submitted & saved successfully!");

    setFormData({
      name: "",
      dob: "",
      gender: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      course: "",
      branch: "",
      prev: "",
      percentage: "",
      email: "",
      declare: false,
    });
  };

  return (
    <>
      <h1>Student Registration Form</h1>
       <ToastContainer />

      <form className="box" onSubmit={handleSubmit}>
        <h3>Personal Details</h3>

        <label>Full Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} /><br /><br />

        <label>Date of Birth</label>
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} /><br /><br />

        <label>Gender</label>

        <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
        <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
        <input type="radio" name="gender" value="Other" onChange={handleChange} /> Other
        <br /><br />


        <label>Mobile Number</label>
        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />

        <h3>Address Details</h3>

        <label>Address</label>
        <input type="text" name="address" value={formData.address} onChange={handleChange} /><br /><br />

        <label>City</label>
        <input type="text" name="city" value={formData.city} onChange={handleChange} /><br /><br />

        <label>State</label>
        <select name="state" value={formData.state} onChange={handleChange}>
          <option value="">-- Select State --</option>
          <option>Andhra Pradesh</option>
          <option>Arunachal Pradesh</option>
          <option>Assam</option>
          <option>Bihar</option>
          <option>Chhattisgarh</option>
          <option>Goa</option>
          <option>Gujarat</option>
          <option>Haryana</option>
          <option>Himachal Pradesh</option>
          <option>Jharkhand</option>
          <option>Karnataka</option>
          <option>Kerala</option>
          <option>Madhya Pradesh</option>
          <option>Maharashtra</option>
          <option>Manipur</option>
          <option>Meghalaya</option>
          <option>Mizoram</option>
          <option>Nagaland</option>
          <option>Odisha</option>
          <option>Punjab</option>
          <option>Rajasthan</option>
          <option>Sikkim</option>
          <option>Tamil Nadu</option>
          <option>Telangana</option>
          <option>Tripura</option>
          <option>Uttar Pradesh</option>
          <option>Uttarakhand</option>
          <option>West Bengal</option>
        </select><br /><br />

        <label>Pincode</label>
        <input type="number" name="pincode" value={formData.pincode} onChange={handleChange} />

        <h3>Academic Details</h3>

        <label>Course</label>
        <select name="course" value={formData.course} onChange={handleChange}>
          <option value="">-- Select Course --</option>
          <option value="MBA">MBA</option>
          <option value="MCA">MCA</option>
          <option value="BTECH">B.Tech</option>
        </select><br /><br />

        {formData.course === "BTECH" && (
          <>
            <label>Branch</label>
            <select name="branch" value={formData.branch} onChange={handleChange}>
              <option value="">-- Select Branch --</option>
                <option value="CSE">Computer Science & Engineering</option>
                    <option value="IT">Information Technology</option>
                    <option value="ECE">Electronics & Communication Engineering</option>
                    <option value="EEE">Electrical & Electronics Engineering</option>
                    <option value="ME">Mechanical Engineering</option>
                    <option value="CE">Civil Engineering</option>
                    <option value="AIML">AI & Machine Learning</option>
                    <option value="DS">Data Science</option>
            </select> <br /><br />
          </>  
        )}

        <label>Previous Qualification</label>
        <input type="text" name="prev" value={formData.prev} onChange={handleChange} /><br /><br />

        <label>Percentage</label>
        <input type="number" name="percentage" value={formData.percentage} onChange={handleChange} /><br /><br />

        <label>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />

        <h3>Declaration</h3>
        <input type="checkbox" name="declare" checked={formData.declare} onChange={handleChange} />
        <label>I declare that I have read the guidelines and satisfy the eligibility criteria for this course. I agree
          to abide by the rules and regulations of the institution. I confirm that the documents and details
          submitted are authentic.</label>

        <div className="button1">
          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
}

export default App;
