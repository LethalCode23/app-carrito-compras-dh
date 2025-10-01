import { useContext, useEffect, useState } from "react"
import "../styles/CardComponent.css"
import { CardContext } from "../context/CardContext"

export const CardComponent = ({ id, image, title, description, price, handlerAdd, handlerRemove }) => {

  const { shoppingList } = useContext(CardContext)
  const [added, setAdded] = useState(false)

  const addProduct = () => {
    handlerAdd()
    setAdded(true)
  }

  const removeProduct = () => {
    handlerRemove()
    setAdded(false)
  }

  const checkAdded = () => {
     
    const productInCart = shoppingList.find(product => product.id === id)
    setAdded(productInCart)
  }

  useEffect(() => {
    checkAdded()
  }, [])

  return (
    <div className="card">

      <img className="card-img" src={image} alt={title} />

      <div className="card-content">
        <div className="card-content">
          <h3 className="card-title">{title}</h3>
          <p className="card-descrition">{description}</p>
          <p className="card-price">{price}</p>
        </div>

        {
          added
            ?
            <button
              type="button"
              className="remove-btn"
              onClick={removeProduct}
            >Remove from Cart
            </button>
            :
            <button
              type="button"
              className="add-btn"
              onClick={addProduct}
            > Add to Cart
            </button>
        }
      </div>
    </div>
  )
}