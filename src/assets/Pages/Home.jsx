import { useEffect, useState } from "react";
import Spinner from "../Components/Spinner";
import Product from "../Components/Product";




const Home =() => {
    const API_URL = "https://fakestoreapi.com/products";
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState ([]);

  async function fetchProductData(params) {
     setLoading (true);
     try {
           const res = await fetch(API_URL);
          const data = await res.json();

          setPosts(data);
     }
     catch (error) {
       console.log("Error aagya hai");
       setPosts([]);
     }
     setLoading (false);
      }
 
      useEffect (() => {
          fetchProductData();
      },[])



    return ( 
    <div className="flex justify-center items-center" >
        <div className="flex justify-center items-center" >
             {
                loading ? 
                <Spinner/>  :
                posts.length > 0 ?
                ( <div className="grid md:grid-cols-1 lg:grid-cols-4 max-w-5xl p-2 
                                  mx-auto space-y-10 space-x-5 min-h-[80vh]">
                    {
                      posts.map( (post) => (
                        <Product key = {post.id} post={post}/>
                  
                       ))
                   }
                    </div>) :
                    <div className="flex justify-center items-center">
                        <p>   NO Data Found </p>
                    </div>

                }
            </div>
          
        </div>
    );
};


export default Home;