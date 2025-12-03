import Product from "./Product"




export default function ProductList(props) {
  return (
    
      props.ProductList.map((product ,index)=>{
        return <Product product={product}/>
      })
        
      
   
  )
}
