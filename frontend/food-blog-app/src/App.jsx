import './App.css'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import Home from './pages/Home';
import MainNavigation from './components/MainNavigation';
import axios from 'axios'
import AddFoodRecipe from './pages/AddFoodRecipe';
import EditRecipe from './pages/EditRecipe';
import RecipeDetails from './pages/RecipeDetails';
import Recipes from './pages/Recipes';
function App(){

  const getAllRecipes=async()=>{
    let allRecipes=[]
    await axios.get('http://localhost:5000/recipe').then(res=>{
      allRecipes=res.data
    })
    return allRecipes
  }
const getMyRecipes=async()=>{
  let user=JSON.parse(localStorage.getItem("user"))
  let allRecipes=await getAllRecipes()
  return allRecipes.filter(item=>item.createdBy===user._id)
}
const getFavRecipes=()=>{
  return JSON.parse(localStorage.getItem("fav"))
}
const getRecipe = async ({ params }) => {
  const res = await axios.get(
    `http://localhost:5000/recipe/${params.id}`
  );

  return res.data;
};

  const router=createBrowserRouter([
     {
      path:"/",
      element:<MainNavigation/>,
      children:[
   {
      path:"/",
      element:<Home/>,loader:getAllRecipes
    },
    {
      path:"/myRecipe",
      element:<Home/>,loader:getMyRecipes
    },
      {
      path:"/favRecipe",
      element:<Home/>,loader:getFavRecipes
    },
    {
    path:"/recipe/:id",
    element:<RecipeDetails/>,
    loader:getRecipe
},
    {
      path:"/addRecipe",
      element:<AddFoodRecipe/>
    },
     {
      path:"/editRecipe/:id",
      element:<EditRecipe/>
    },{
      path:"/recipes",
      element:<Recipes/>
    }
      ]
    }
 
  ])
  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}
export default App;