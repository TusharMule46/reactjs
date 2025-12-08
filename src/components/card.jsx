import React from 'react'
import { Bookmark } from 'lucide-react';
const card = (props) => {
  return (
   <div className="Card">
     <div>  <div className="top ">
        <img src= {props.imglogo} alt="" />
         <button>Save <Bookmark size={15}  /></button>
       </div>
   
       <div className="center">
         <h3>{props.company} <span>{props.dateofpost}</span></h3>
       
         <h2>{props.posts}</h2>
   
         <div className='tag'><h4>{props.level}</h4>
         <h4>{props.post}</h4></div>
       </div></div>
   
       <div className="bottom">
   <div>      
      <h3>{props.payment  }/hr 
      </h3> 
      <p>{props.loc}</p></div>
      
      <div><button>Apply Now</button>
      
      </div>
       </div>
     </div>
  )
}

export default card