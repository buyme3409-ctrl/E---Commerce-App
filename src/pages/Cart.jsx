import { useSelector } from 'react-redux';
import { Container } from 'react-bootstrap';
import CartItem from '../components/CartItem';

export default function Cart() {
    const cart = useSelector((state) => state.cart);
    let subtotal = 0;
    cart.forEach((item) => {
        // assumes price is in the format 'RMxx'
        // now it multiplies by the amount
        //Since the cart state changes, we need to loop through using for each loop to get the `subtotal` by multiplying the item price and item amount

        subtotal += parseInt(item.price.substring(2)) * item.amount;
    }); // The Cart component is responsible for displaying the items that have been added to the shopping cart. It uses the useSelector hook to access the cart state from the Redux store, which contains an array of items in the cart. The component calculates the subtotal by iterating over each item in the cart and multiplying its price by the quantity (amount) of that item. The price is assumed to be in the format 'RMxx', so the substring method is used to extract the numeric part of the price for calculation. Finally, the component renders a list of CartItem components for each item in the cart and displays the subtotal at the bottom.
    return (
        <Container>
            <h2>Your Cart:</h2>
            {cart.map((item, index) => (
                <CartItem key={item.index} item={item} />
            ))}
            <h4>Subtotal: RM{subtotal}</h4>
        </Container>
    );
}
