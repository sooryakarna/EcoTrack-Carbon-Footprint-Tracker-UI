import React from "react";

function App(){

const data = {
transport:40,
electricity:30,
food:30
};

return(

<div style={{textAlign:"center",marginTop:"50px"}}>

<h1>EcoTrack Dashboard</h1>

<h3>Carbon Usage</h3>

<p>Transport: {data.transport}%</p>
<p>Electricity: {data.electricity}%</p>
<p>Food: {data.food}%</p>

</div>

);

}

export default App;
