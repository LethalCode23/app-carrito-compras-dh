
import { useContext } from "react";
import { CardContext } from "../context/CardContext";
import Swal from "sweetalert2";

export const CartPage = () => {

  const { shoppingList, removeProduct, incrementQuantity, decrementQuantity } = useContext(CardContext);

  const calculateTotal =() => {
    return shoppingList.reduce((total, product) => total + product.price * product.quantity, 0).toFixed(2);
  }

  const handlerPurchse = () => {

    const productsPurchased = shoppingList.map(product => ({

      title: product.title,
      quantity: product.quantity,
    }));

     Swal.fire({
        icon: 'success',
        title: 'Purchase Successful',
        text: `You have purchased ${productsPurchased.title} with quantities: ${productsPurchased.quantity}. Total amount: $${calculateTotal()}`,
        footer: 'Thank you for your purchase!'
      })
  }

  return (
    <>
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Price</th>
          <th scope="col">Total</th>
          <th scope="col">Delete</th>
        </tr>
      </thead>
      <tbody>

        {shoppingList.map(product => (

             <tr key={product.id}>
              <th scope="row">{product.title}</th>
              <td>{product.price}</td>

              <td>
                <button className="btn btn-outline-primary" onClick={() => decrementQuantity(product.id)}>-</button>
                <button className="btn btn-primary">{product.quantity}</button>
                <button className="btn btn-outline-primary" onClick={() => incrementQuantity(product.id)}>+</button>
              </td>

              <td>{product.quantity}</td>
              <td>
                <button 
                className="btn btn-danger"
                onClick={() => removeProduct(product.id)}
                >Delete</button>
              </td>
            </tr>
        ))}

        <tr></tr>
        <th><b>TOTAL: </b></th>
        <td></td>
        <td></td>
        <td>{calculateTotal()}</td>

      </tbody>
    </table>

    <button className="btn btn-primary" onClick={handlerPurchse}>Shopping</button>
    </>
  )
}