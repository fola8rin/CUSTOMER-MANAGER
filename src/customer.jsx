import Header from "./Header";
import Invoice from "./invoice";

const CUSTOMER = ({customerlist}) => {


    return ( 

<>

<Header></Header>





    <center><h1 className="headingtwo">View Customers : Total Customers {customerlist.length}</h1></center>
    

<div className="customerlistII">

  <div className="listheaderII">
    <span>#</span>
    <span>Customer Name</span>
    <span>Contact</span>
   
    
  </div>

  {customerlist.map((element) => (

    <div className="customerrowII" key={element.id}>

      <span>{element.id}</span>

      <span>{element.Name}</span>

      <span>{element.Contact}</span>


      

    </div>

  ))}

</div>
        






</>
    
     );
}
 
export default  CUSTOMER;