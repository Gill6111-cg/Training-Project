import foodRecipe from '../assets/foodRecipe.png'
import Footer from '../components/Footer'
import InputForm from '../components/InputForm'
import Modal from '../components/Modal'
import Navbar from '../components/Navbar'
import RecipeItems from '../components/RecipeItems'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home(){
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)

    const addRecipe = () => {
        let token = localStorage.getItem("token")
        if (token)
            navigate("/addRecipe")
        else {
            setIsOpen(true)
        }
    }

    const viewAllRecipes = () => {
        navigate("/recipes")
    }

    return(
        <>
         <section className='home'>
            <div className='left'>
                <h1>Food Recipe</h1>
                <h5>
                  It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. 
                  The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, making it look like readable English.
                </h5>
                <button onClick={addRecipe}>Share your recipe</button><br></br>
                {/* ✅ New button */}
                <button 
                  onClick={viewAllRecipes} 
                  style={{
                    marginTop: "12px",
                    color: "white",
                    border: "none",
                    background: "linear-gradient(135deg, #213547 0%, #2c4860 100%)",
                    width: "200px",
                    padding: "0.8rem",
                    borderRadius: "30px",
                    fontWeight: "600",
                    fontSize: "15px",
                    letterSpacing: "0.3px",
                    cursor: "pointer",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e)=> e.target.style.background="linear-gradient(135deg, #2c4860 0%, #213547 100%)"}
                  onMouseLeave={(e)=> e.target.style.background="linear-gradient(135deg, #213547 0%, #2c4860 100%)"}
                >
                  View All Recipes
                </button>
            </div>
            <div className='right'>
                <img src={foodRecipe} width="320px" height="300px" alt="Food Recipe"/>
            </div>
         </section>

         <div className='bg'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
              <path fill="#d4f6e8" fillOpacity="1" d="M0,32L40,32C80,32,160,32,240,58.7C320,85,400,139,480,149.3C560,160,640,128,720,101.3C800,75,880,53,960,80C1040,107,1120,181,1200,213.3C1280,245,1360,235,1400,229.3L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
            </svg>
         </div>

         {isOpen && (
           <Modal onClose={()=>setIsOpen(false)}>
             <InputForm setIsOpen={()=>setIsOpen(false)}/>
           </Modal>
         )}

         <div className='recipe'></div>
         <RecipeItems/>
        </>
    )
}

export default Home
