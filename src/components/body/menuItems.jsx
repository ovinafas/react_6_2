import React from 'react';
//import { Card } from 'react-bootstrap';
import Products from '../data/products';

import { useRef, useEffect } from 'react';


function MenuItems() {

  const productList = Products;
  console.log(productList);

  const inpLem = useRef(null);

  useEffect( ()=>{
    inpLem.current.focus();
  },[] );

  

  return (
    <>
    <div className='parent-div'>
      {productList.map((items, index) => (
        <div key={index} className='child-div'>
          <img src={items.Image} alt={items.name} />
          <h2>{items.name}</h2>
          <p>{items.description}</p>
          <span>{items.price}</span>
        </div>
      ))}
    </div>

    <input  ref={inpLem} type='text'    style={{padding:'5px' , marginTop:'20px'}} />
   </>  
  );

  



    
    // <div className="d-flex gap-3 flex-wrap">
    //   {Products.map((items) => (
    //     <Card style={{ width: '18rem' }} key={items.id}>
    //       <Card.Img variant="top" src={items.Image} />
    //       <Card.Body>
    //         <Card.Title>{items.name}</Card.Title>
    //         <Card.Text>{items.description}</Card.Text>
    //       </Card.Body>
    //     </Card>
    //   ))}
    // </div>
  
}

export default MenuItems;
