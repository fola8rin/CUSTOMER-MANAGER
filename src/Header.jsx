import { Link } from "react-router-dom";
import Companylogo from './assets/customer.png'
import home from './assets/home.png'
import invoice from './assets/invoice.png'
import group from './assets/group.png'



const Header = () => {




    return (  

<>
<div className="divlogo">


       <img  className="logo" src=
{Companylogo}
 alt="Companylogo" />
</div><br></br>


  <div className="divlogo2">

       <Link to="/homepage" className="icons">
  <img className="linkicon" src={home} alt="Home" />
  Home
</Link>


  <Link to="/invoice" className="icons">
  <img className="linkicon" src={invoice} alt="Home" />
  Invoice
</Link>

<Link to="/customer" className="icons">
  <img className="linkicon" src={group} alt="Home" />
  Customers
</Link>



 
     
  </div>



</>

    );
}
 
export default Header;