import { useState } from "react";

export default function Create() {
  const initialData = {
    RollNO: "",
    CNIC: "",
  };

  const [values, setValues] = useState(initialData);

  const [StudentName, setStudentName] = useState("");
  const [FatherName, setFatherName] = useState("");
  const [DateOfBirth, setDateOfBirth] = useState("");
  const [Email, setEmail] = useState("");
  const [Contact, setContact] = useState("");
  const [Gender, setGender] = useState("");
  const [Subject, setSubject] = useState("");
  const [Resume, setResume] = useState(null);
  const [Address, setAddress] = useState("");

  
  const isEmailInvalid = (email) => {
    return !/^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/.test(email);
  };

  const handleCnic = (e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 13);

    value = value
      .replace(/^(\d{5})(\d)/, "$1-$2")
      .replace(/^(\d{5})-(\d{7})(\d)/, "$1-$2-$3");

    setValues({ ...values, CNIC: value });
  };

  const handlePhone = (e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 11);
    setContact(value);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    const allowedTypes = /(\.pdf|\.doc|\.docx)$/i;

    if (file && !allowedTypes.test(file.name)) {
      alert("Only PDF or DOC files are allowed!");
      e.target.value = null;
      return;
    }

    setResume(file);
  };

  const handleReset = () => {
    setValues(initialData);
    setStudentName("");
    setFatherName("");
    setDateOfBirth("");
    setEmail("");
    setContact("");
    setGender("");
    setSubject("");
    setResume(null);
    setAddress("");

    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = null;
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  const isEmpty =
    !values.RollNO &&
    !values.CNIC &&
    !StudentName &&
    !FatherName &&
    !DateOfBirth &&
    !Email &&
    !Contact &&
    !Gender &&
    !Subject &&
    !Resume &&
    !Address;

  if (isEmpty) {
    alert("Please fill the form!");
    return;
  }

  if (isEmailInvalid(Email)) {
    alert("Invalid Email Format!");
    return;
  }

  if (Contact.length !== 11) {
    alert("Phone number must be 11 digits!");
    return;
  }

  if (values.CNIC.replace(/-/g, "").length !== 13) {
    alert("CNIC must be 13 digits!");
    return;
  }

  const finalData = {
    ...values,
    StudentName,
    FatherName,
    DateOfBirth,
    Email,
    Contact,
    Gender,
    Subject,
    Resume,
    Address,
  };

  console.log(finalData);
  alert("Form Submitted Successfully");
};

    

    

  return (
    <div
      className="container"
      style={{ textAlign: "center", backgroundColor: "pink" }}
    >
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <div className="row mt-3">
          <label className="col-4">Roll No:</label>
          <div className="col-8">
            <input
              type="text"
              className="form-control"
              value={values.RollNO}
              placeholder="Enter your Roll-No"
              onChange={(e) => setValues({ ...values, RollNO: e.target.value })}
            />
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Student Name*</label>
          <div className="col-8">
            <input
              type="text"
              className="form-control"
                            placeholder="Enter your Name"

              value={StudentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">CNIC*</label>
          <div className="col-8">
            <input
              type="text"
              className="form-control"
              placeholder="12345-1234567-1"
              value={values.CNIC}
              onChange={handleCnic}
            />
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Father Name:</label>
          <div className="col-8">
            <input
              type="text"
              className="form-control"
              placeholder="Enter your Father Name"
              value={FatherName}
              onChange={(e) => setFatherName(e.target.value)}
            />
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Date Of Birth:</label>
          <div className="col-8">
            <input
              type="date"
              className="form-control"
              value={DateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
            />
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Email*</label>
          <div className="col-8">
            <input
              type="email"
              className="form-control"
              value={Email}
              placeholder="example@gmail.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Contact*</label>
          <div className="col-8">
            <div
              style={{
                display: "flex",
                border: "1px solid #ccc",
                borderRadius: "4px",
                alignItems: "center",
              }}
            >
              <span style={{ padding: "8px", background: "#8f6969" }}>+92</span>
              <input
                type="text"
                className="form-control"
                style={{ border: "none", outline: "none" }}
                placeholder="xxxxxxxxxxx"
                value={Contact}
                onChange={handlePhone}
              />
            </div>
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Gender*</label>
          <div className="col-8">
            <input
              type="radio"
              value="Male"
              name="Gender"
              checked={Gender === "Male"}
              onChange={(e) => setGender(e.target.value)}
            />{" "}
            Male
            <input
              type="radio"
              value="Female"
              name="Gender"
              className="ms-3"
              checked={Gender === "Female"}
              onChange={(e) => setGender(e.target.value)}
            />{" "}
            Female
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Subject*</label>
          <div className="col-8">
            <select
              className="form-select"
              value={Subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="">Select Subject</option>
              <option value="Math">Math</option>
              <option value="English">English</option>
            </select>
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Resume*</label>
          <div className="col-8">
            <input type="file" className="form-control" onChange={handleFile} />
          </div>
        </div>

        <div className="row mt-3">
          <label className="col-4">Address*</label>
          <div className="col-8">
            <textarea
              className="form-control"
              value={Address}
              onChange={(e) => setAddress(e.target.value)}
            ></textarea>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="btn btn-primary mt-3 me-2"
        >
          Reset
        </button>

        <button type="submit" className="btn btn-primary mt-3">
          Submit
        </button>
      </form>
    </div>
  );
}
