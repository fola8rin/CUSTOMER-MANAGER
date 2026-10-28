
import Header from "./Header";

const Homepage = () => {
   
    return ( 
     <>

       <div className="homepage">

  <Header />

  <div className="welcome">
    <h1>Welcome, ADMIN 👋</h1>


    <p>
      CUSTOMER MANAGER is a simple dashboard that helps you organize,
      track, and manage your customers in one place.
    </p>
  </div>

  <div className="about-manager">

    <h2>What is Customer Manager?</h2>

    <p>
      Customer Manager allows you to keep important customer information
      such as their name, phone number, email address, payment status,
      and additional descriptions. Instead of keeping customer records
      in notebooks or scattered files, you can manage everything from
      one dashboard.
    </p>

  </div>

  <div className="how-to-use">

    <h2>How to use Customer Manager</h2>

    <div className="steps">

      <div className="step">
        <h3>1. Add a Customer</h3>
        <p>
          Go to the Customers section and add a new customer by entering
          their basic information and description.
        </p>
      </div>

      <div className="step">
        <h3>2. Manage Customers</h3>
        <p>
          View your customers and their information from the customer
          dashboard. You can update their details whenever necessary.
        </p>
      </div>

      <div className="step">
        <h3>3. Track Payments</h3>
        <p>
          Mark customers as Paid or Not Paid so you can easily keep track
          of outstanding payments.
        </p>
      </div>

      <div className="step">
        <h3>4. Edit or Delete</h3>
        <p>
          Update customer information when something changes or remove
          a customer record when it is no longer needed.
        </p>


      
      </div>



    </div>

    
  </div>

   


</div>
        
        
        </>
     );
}
 
export default Homepage;