import { Badge, Container, Nav, Navbar } from 'react-bootstrap';
import { Provider, useSelector } from 'react-redux';
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import { store } from './store';

export function Layout() {
  const cart = useSelector((state) => state.cart);

  const totalItemsInCart = cart.reduce((accumulator, item) => {
    return accumulator + item.amount;
  }, 0); // The Layout component is responsible for rendering the navigation bar and the main layout of the application. It uses the useSelector hook to access the cart state from the Redux store, which contains an array of items in the cart. The component calculates the total number of items in the cart by using the reduce method to sum up the amount of each item in the cart. This total is then displayed as a badge on the cart link in the navigation bar, allowing users to see how many items they have added to their cart at a glance.

  return (
    <>
      <Navbar bg="light" expand="light">
        <Container>
          <Navbar.Brand as={Link} to={'/'}>E-Commerce App</Navbar.Brand>
          <Nav>
            <Nav.Link as={Link} to={'/cart'}>
              <i className='bi bi-cart'></i>
              <Badge pill variant="primary">{totalItemsInCart}</Badge>
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Outlet />
    </>
    // The component returns a Navbar component from React Bootstrap that includes a brand link to the home page and a navigation link to the cart page. The cart link includes an icon and a badge that displays the number of items in the cart. Below the navigation bar, the Outlet component is rendered, which will display the content of the child routes (Home and Cart) based on the current URL.
  )

}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='cart' element={<Cart />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>

  )
}
