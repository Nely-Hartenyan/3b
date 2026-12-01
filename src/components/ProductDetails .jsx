import { useParams } from "react-router";

function ProductDetails (){
      const { productId } = useParams();
      console.log(typeof productId);
      
    return (
        <>
            <h1>ProductDetails </h1>
        </>
    )
}

export default ProductDetails