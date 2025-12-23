import React from 'react';
import { Card } from 'react-bootstrap';
import Products from '../data/products';

function MenuItems() {
  return (
    <div className="d-flex gap-3 flex-wrap">
      {Products.map((items) => (
        <Card style={{ width: '18rem' }} key={items.id}>
          <Card.Img variant="top" src={items.Image} />
          <Card.Body>
            <Card.Title>{items.name}</Card.Title>
            <Card.Text>{items.description}</Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

export default MenuItems;
