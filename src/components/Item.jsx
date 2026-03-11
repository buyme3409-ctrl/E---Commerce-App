import { Button, Card } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addToCart } from '../feature/cart/cartSlice';

export default function Item({ item }) {
    // The Item component is responsible for displaying the details of a single item, including its image, name, description, and price. It also includes an "Add to Cart" button that allows users to add the item to their shopping cart.
    const dispatch = useDispatch();
    // The useDispatch hook is used to get the dispatch function from the Redux store. This allows us to dispatch actions to update the state of the cart when an item is added.

    function addItem() {
        return dispatch(addToCart(item));
        // The addItem function dispatches the addToCart action with the item as the payload. This will update the cart state in the Redux store, allowing the item to be added to the cart when the "Add to Cart" button is clicked.
    }

    return (
        // The component returns a Card component from React Bootstrap that displays the item's image, name, description, and price. The "Add to Cart" button is included in the card body, and when clicked, it triggers the addItem function to add the item to the cart.
        <Card>
            <Card.Img variant="top" src={`https://picsum.photos/id/${item.id}/200`} alt={item.name} />
            <Card.Body>
                <Card.Title>{item.name}</Card.Title>
                <Card.Text>{item.description}
                    <br />
                    Price: {item.price}
                </Card.Text>
                <Button variant="primary" onClick={addItem}>Add to Cart</Button>
            </Card.Body>
        </Card>
    );
}




