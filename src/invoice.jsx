import { supabase } from "./supabase";
import { useState, useEffect } from "react";
import Header from "./Header";
import add from "./assets/plus.png";
import deleteIcon from "./assets/delete.png";
import checkIcon from "./assets/check.png";
import time from "./assets/time.png";
import Edit from "./assets/edit.png";

const Invoice = ({customerlist, setcustomerlist}) => {

const [Nameofcustomer, setcustomername] = useState("");
const [Customercontact, setcustomercontact] = useState("");
const [descriptions, setdescriptions] = useState("");
const [showForm, setshowform] = useState(false);
const[status, setstatus] = useState(false);
const[editcustomer, seteditcustomer] = useState(null);

useEffect(() => {
if (editcustomer) {
setcustomername(editcustomer.Name);
setcustomercontact(editcustomer.Contact);
setdescriptions(editcustomer.Description);
setshowform(true);
}
}, [editcustomer]);

function handleclick() {
if (
Nameofcustomer.trim() === "" ||
Customercontact.trim() === "" ||
descriptions.trim() === ""
) {
alert("One or more fields are empty");
return;
}


if(editcustomer){

setcustomerlist(customers =>
customers.map(customer =>
customer.id === editcustomer.id
? {
...customer,
Name: Nameofcustomer,
Contact: Customercontact,
Description: descriptions
}
: customer
)
);


setcustomername("");
setcustomercontact("");
setdescriptions("");
setshowform(false);

} 

else{

const newcustomerlist = {
id: Date.now(),
Name: Nameofcustomer,
Contact: Customercontact,
Description: descriptions,
Status: "Pending"
};

setcustomerlist((s) => [...s, newcustomerlist]);
setcustomername("");
setcustomercontact("");
setdescriptions("");
setshowform(false);
}

}

function removecustomer(id) {
setcustomerlist((s) => s.filter((element) => element.id !== id));
}

function statushandleclick(id) {
setcustomerlist((s) =>
s.map((element) =>
element.id === id
? {
...element,
Status: element.Status === "Pending" ? "Paid" : "Pending"
}
: element
)
);
}
return ( 
<>
<Header />

<center><h1 className="headingtwo">Invoices</h1></center>
<center> 
<button
className="addcustomerbtn"
onClick={() => {
seteditcustomer(null);
setshowform(true);
}}
>
<img className="linkicon" src={add} />
ADD CUSTOMER
</button>

</center>

{showForm && (


<div id="infodisplay" className="info">

<input
type="text"
value={Nameofcustomer}
placeholder="Enter CustomerName"
onChange={(e) => setcustomername(e.target.value)}
/>

<input
type="text"
value={Customercontact}
placeholder="Enter CustomerContact"
onChange={(e) => setcustomercontact(e.target.value)}
/>

<textarea 
rows={10}
cols={30}

value={descriptions}
placeholder="Enter Description of Goods or Service"
onChange={(e) => setdescriptions(e.target.value)}

></textarea>

<button onClick={handleclick}>
ADD CUSTOMER
</button>

</div>

)}

{status && (
<button onClick={statushandleclick}>
<img
className="linkicon"
src={check}
alt="paid"
/>Paid
</button>

)}

<div className="customerlist">

<div className="listheader">
<span>#</span>
<span>Customer Name</span>
<span>Contact</span>
<span>Description</span>
<span>Status</span>
</div>

{customerlist.map((element) => (

<div className="customerrow" key={element.id}>

<span>{element.id}</span>

<span>{element.Name}</span>

<span>{element.Contact}</span>

<span>{element.Description}</span>

<span>{element.Status}</span>

<span> <button onClick={() => removecustomer(element.id)}>
<img
className="linkicon"
src={deleteIcon}
alt="Delete"
/>
</button>
</span>

<span> <button onClick={() => seteditcustomer(element)}>
<img
className="linkicon"
src={Edit}
alt="edit"
/>
</button>
</span>

<span><button onClick={() => statushandleclick(element.id)}>

<img
className="linkicon"
src={element.Status === "Pending" ? time : checkIcon}
alt={element.Status}
/>

{element.Status}

</button></span>

</div>

))}

</div>
</>
);
}
export default Invoice ;