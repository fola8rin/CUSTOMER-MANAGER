
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Companylogo from './assets/customer.png'

const LOGIN = () => {



    const [isloggedin, setisLogggedin] = useState(false);
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
const navigate = useNavigate();
  function handleclick() {

    if (email === "12" && password === "1234") {
      setisLogggedin(true);
        navigate("/homepage");


        
    } else {
      alert("invalid credentials");
    }

    setemail("");
    setpassword("");
  }

  return (
    <>

    <div className="divlogo">
    
    
           <img  className="logo" src=
    {Companylogo}
     alt="Companylogo" />
    </div>

     <center><h1>CUSTOMER MANAGER</h1></center><br></br>
     
      <div className="form">
       <h1 className="headingthree">Simplify Customer Management. Stay Organized. Grow Your Business.

             

       </h1>
         
            <p className="passwordandemail">     (email === "12" && password === "1234")         </p>
         





        <input
          type="text"
          value={email}
          placeholder="Enter Email"
          onChange={(e) => setemail(e.target.value)}
        />

        <input
          type="password"
          value={password}
          placeholder="Enter password"
          onChange={(e) => setpassword(e.target.value)}
        />

        <button onClick={handleclick}>
          LOGIN
        </button>



          <button>
           SIGNUP
        </button>

      </div>
    </>
  );
};

export default LOGIN;