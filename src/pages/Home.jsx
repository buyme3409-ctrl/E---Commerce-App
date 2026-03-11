import { Container, Row, Col } from 'react-bootstrap';
import Item from '../components/Item';

const items = [
    { id: 1, name: "Pen", description: "It's a pen.", price: "RM10" },
    { id: 2, name: "Laptop", description: "I think its a laptop.", price: "RM1200" },
    { id: 3, name: "iPhone 3", description: "Might be iPhone4.", price: "RM300" },
    // The items array is a hardcoded list of products that will be displayed on the home page. Each item has an id, name, description, and price. This array is used to render the Item components on the home page, allowing users to see the available products and add them to their cart.
];

export default function Home() {
    return (
        // The Home component is responsible for displaying the list of items available for purchase. It uses the Container, Row, and Col components from React Bootstrap to create a responsive grid layout. The items array is mapped over to render an Item component for each product, passing the item data as a prop to the Item component.
        <Container>
            <Row>
                {items.map((item) => (
                    <Col key={item.id} md={3}>
                        <Item item={item} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

// In the Home.jsx, we passed an array of items as a prop to Item.jsx component.
