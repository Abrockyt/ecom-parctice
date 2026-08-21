
import {Link} from 'react-router-dom';


export default function ProductCard({ product }) {  //used prop here to pass the product data from the parent component to this child component. The product prop is an object that contains information about a specific product, such as its name, price, and image URL. By using props, we can create reusable components that can display different products based on the data passed to them.
    return (
        <div className = "product-card" >
            <img src={product.image} className = "product-card-image" />
            <div className = "product-card-content">
                <h3 className = "product-card-name">{product.name}</h3>    
                <p className = "product-card-price">${product.price.toFixed(2)}</p>
                <div className = "product-card-actions" >
                    <Link className = "btn btn-secondary">
                        View details
                    </Link>
                    <button className = "btn btn-primary">Add to Cart</button>
                </div>
            </div>
        </div>
    );
}