// Write your code here
import './index.css'
import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const checkoutValue = cartList.map(
        eachItem => eachItem.quantity * eachItem.price,
      )

      const sum = checkoutValue.reduce(
        (accumulator, currentValue) => accumulator + currentValue,
        0,
      )

      return (
        <div className="checkout-container">
          <h1 className="checkout-head">
            Order Total: <span className="checkout-price">Rs {sum}/-</span>
          </h1>
          <p className="checkout-items">{cartList.length} Items in cart</p>
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
