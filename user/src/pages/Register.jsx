import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");

  const navigate = useNavigate();

  const registerUser = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("image", image);
    // Api call
    try {
      let res = await fetch("http://localhost:9000/api/user/register", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        res = await res.json();
        // console.log(res);
        navigate("/login");
        alert(res.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          registerUser(e);
        }}
        className="w-[500px]  space-y-5 text-xl  font-serif  border  p-5  m-auto mt-10 shadow-amber-600 shadow-2xs  rounded-2xl"
      >
        <div>
          <label htmlFor="name">
            Name
            <input
              onChange={(e) => {
                setName(e.target.value);
              }}
              className="border outline-none p-3 rounded-2xl w-full
              "
              type="text"
              placeholder="Enter name....."
            />
          </label>
        </div>

        <div>
          <label htmlFor="name">
            Email
            <input
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="border outline-none p-3 rounded-2xl w-full
              "
              type="email"
              placeholder="Enter Email....."
            />
          </label>
        </div>

        <div>
          <label htmlFor="name">
            Password
            <input
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="border outline-none p-3 rounded-2xl w-full
              "
              type="password"
              placeholder="Enter password....."
            />
          </label>
        </div>

        <div>
          <label htmlFor="name">
            Profile Image
            <input
              onChange={(e) => {
                setImage(e.target.files[0]);
              }}
              className="border outline-none p-3 rounded-2xl w-full
              "
              type="file"
              placeholder="Enter image....."
            />
          </label>
        </div>

        <div className="border  bg-amber-500 text-center text-white  outline-none p-4 text-2xl rounded-2xl w-full">
          <button>Register</button>
        </div>
      </form>
    </div>
  );
}

export default Register;
