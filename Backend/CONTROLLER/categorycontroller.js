import categorymodel  from "../MODEL/Categorymodel.js";
import slugify from "slugify";
export let createcategory = async (req, res) => {
  try {
    let { name } = req.body;
    if (!name) {
      return res.status(401).send({
        message: "Name is Required",
      });
    }
      let existingcategory = await categorymodel.findOne({ name });
      if (existingcategory) {
        return res.status(200).send({
          success: true,
          message: "Category Already Exists",
        });
      }
      let category =new categorymodel({ name, slug: slugify(name) });
      category.save()
      return res.status(201).send({
        success: true,
        message: "New Category created",
        category,
      });
    
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in CreateCategorycontroller",
      error,
    });
  }
};
//update
export let updatecategory=async(req,res)=>{
  try {
    let {name}=req.body
    let {id}=req.params
    let category=await categorymodel.findByIdAndUpdate(id,{name,slug:slugify(name)},{new:true})
    if(category){
      res.status(200).send({
        success:true,
        message:"Category updated Succesfully",
        category
      })
    }else{
      res.status(404).send({
        success:true,
        message:"Category Not Found"
      })
    }
    
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in UpdateCategorycontroller",
      error,
    })
  }
}
//get all
export let getallcategory=async(req,res)=>{
  try {
    let category=await categorymodel.find()
    if(category){
      res.status(200).send({
        success: true,
        message: "All Category List",
        category,
      })
    }
    
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in GetallCategorycontroller",
      error,
    })
  }
}
export let getcategory=async(req,res)=>{
  try {
    let {slug}=req.params
    let category=await categorymodel.findOne({slug})
    if(category){
      res.status(200).send({
        success: true,
        message: "Single Category List",
        category,
      })
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in singleCategorycontroller",
      error,
    })
  }
}
export let deletecategory=async(req,res)=>{
  try {
    let{id}=req.params
    let category=await categorymodel.findByIdAndDelete(id)
    res.status(200).send({
      success:true,
      message:"Deleted Successfully"
    })
    
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in DeleteCategorycontroller",
      error,
    })
  }
}
