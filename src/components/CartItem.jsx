import { Card, Col, Row } from 'react-bootstrap';


export default function CartItem({ item }) {
    return (
        <Card className='mb-2'>
            <Card.Body>
                <Row>
                    <Col xs={4} md={2}>
                        <Card.Img variant="top" src={`https://picsum.photos/id/${item.id}/200`} alt={item.name} />
                    </Col>
                    <Col xs={8} md={6}>
                        <Card.Title>{item.amount} x {item.name}</Card.Title>
                        <Card.Text>{item.description}</Card.Text>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    ); // The CartItem component is responsible for displaying the details of a single item in the shopping cart. It uses the Card component from React Bootstrap to create a card layout for each item. The component receives an item prop, which contains the details of the item, including its name, description, price, and amount. The component displays the item's image, name, description, and the quantity (amount) of the item in the cart. Each CartItem component is rendered within the Cart component to display all items in the cart.
}