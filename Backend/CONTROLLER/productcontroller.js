import slugify from "slugify";
import productmodel from "../MODEL/productmodel.js";
import fs from "fs";
import categorymodel from "../MODEL/Categorymodel.js";
import braintree from 'braintree'
import ordermodel from "../MODEL/ordermodel.js";
import  dotenv  from 'dotenv';
dotenv.config()
//payment gateway
let gateway = new braintree.BraintreeGateway({
  environment: braintree.Environment.Sandbox,
  merchantId: process.env.BRAINTREE_MERCHANT_ID,
  publicKey: process.env.BRAINTREE_PUBLIC_KEY,
  privateKey: process.env.BRAINTREE_PRIVATE_KEY,
});
//product handling controller
export let createproduct = async (req, res) => {
  try {
    let { name, slug, description, price, category, quantity, shipping } =
      req.fields;
    let { photo } = req.files;
    if (!name) {
      return res.status(500).send({ error: "Name is required" });
    } else if (!description) {
      return res.status(500).send({ error: "Description is required" });
    } else if (!price) {
      return res.status(500).send({ error: "Price is required" });
    } else if (!category) {
      return res.status(500).send({ error: "Category is required" });
    } else if (!quantity) {
      return res.status(500).send({ error: "Quantity is required" });
    } else if (photo && photo.size > 1000000) {
      return res
        .status(500)
        .send({ error: "Photo is required and  Should be Less than 1mb" });
    }
    let products = new productmodel({ ...req.fields, slug: slugify(name) });
    if (photo) {
      products.photo.data = fs.readFileSync(photo.path);
      products.photo.contenttype = photo.type;
    }
    await products.save();
    res.status(201).send({
      success: true,
      message: "Product Created Successfully",
      products,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Creating Product",
      error,
    });
  }
};
export let getallproduct = async (req, res) => {
  try {
    let products = await productmodel
      .find({})
      .populate("category")
      .select("-photo")
      .limit(12)
      .sort({ createdAt: -1 }); // select('-photo') is for filtering out image from database
    return res.status(200).send({
      success: true,
      size: products.length,
      message: "All Products List",
      products,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Getting all Products",
      error,
    });
  }
};
export let getproduct = async (req, res) => {
  try {
    let { slug } = req.params;
    let products = await productmodel
      .findOne({ slug })
      .select("-photo")
      .populate("category"); //category key containse reference collection key it wii show details according to that key
    return res.status(200).send({
      success: true,
      message: "Single Product",
      products,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Getting Product",
      error,
    });
  }
};
export let productphoto = async (req, res) => {
  try {
    let { pid } = req.params;
    let products = await productmodel.findById(pid).select("photo"); //for getting only photo
    if (products.photo.data) {
      res.set("content-type", products.photo.contenttype);
      return res.status(200).send(products.photo.data);
    }
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: "Error in Getting Product Photo",
      error,
    });
  }
};
export let deleteproduct = async (req, res) => {
  try {
    let { pid } = req.params;
    await productmodel.findByIdAndDelete(pid).select("-photo");
    return res.status(200).send({
      success: true,
      message: "Succesfully Product Deleted",
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: "Error in Delete Product ",
      error,
    });
  }
};
export let updateproduct = async (req, res) => {
  try {
    let { pid } = req.params;
    let { name } = req.fields;
    let { photo } = req.files;
    let products = await productmodel.findByIdAndUpdate(pid, {
      $set: { ...req.fields, slug: slugify(name) },
    });
    if (photo) {
      products.photo.data = fs.readFileSync(photo.path);
      products.photo.contenttype = photo.type;
    }
    await products.save();

    if (products) {
      return res.status(200).send({
        success: true,
        message: "Succesfully Product Updated",
        products,
      });
    } else {
      return res.status(400).send({
        success: false,
        message: "Product not Found",
      });
    }
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: "Error in Update Product ",
      error,
    });
  }
};
export let filterproduct = async (req, res) => {
  try {
    let { checked, radio } = req.body;
    let filter = {};
    if (checked.length > 0) {
      filter.category = checked; //checked contain id
    }
    if (radio.length) {
      filter.price = { $gte: radio[0], $lte: radio[1] }; //radio contain range betwenn price which is an array
    }
    let products = await productmodel.find(filter);
    res.status(200).send({
      success: true,
      products,
    });
  } catch (error) {
    console.log(error);
    return res.status(400).send({
      success: false,
      message: "Errorr While Filtering Poducts",
      error,
    });
  }
};
//count product
export let countproduct = async (req, res) => {
  try {
    let total=await productmodel.find().estimatedDocumentCount()
    res.status(200).send({
      success:true,
      total
    })
  } catch (error) {
    console.log(error);
    return res.status(400).send({
      success: false,
      message: "Error in Products Count",
      error,
    });
  }
};
//product list based on page
export let productlist=async(req,res)=>{
  try {
    let perpage=4
    let {page}=req.params?req.params:1
    let products=await productmodel.find()
    .select('-photo')
    .skip((page-1)*perpage)
    .limit(perpage)
    .sort({createdAt:1})
    return res.status(200).send({
      success:true,
      products
    })
  } catch (error) {
    console.log(error);
    return res.status(400).send({
      success: false,
      message: "Error in Per page product list",
      error,
    });
  }
}
export let searchproduct=async(req,res)=>{
  try {
    let {keyword}=req.params
    let products=await productmodel.find({
      $or:[ //or is used for either keywords mtching from name field or description field
        {name:{$regex:keyword,$options:'i'}}, //regex operator is used for search same pattern in mongodb
        {description:{$regex:keyword,$options:'i'}}//options operator is used for removing case sensitive during searching
      ]
    }).select('-photo')
    res.send(products)

  } catch (error) {
    console.log(error);
    return res.status(400).send({
      success: false,
      message: "Error in Search product list",
      error,
    });
  }
}
export let similarproduct=async(req,res)=>{
  try {
    let{pid,cid}=req.params
    let products=await productmodel.find({
      category:cid,
      _id:{$ne:pid}
    }).select('-photo').limit(2).populate('category')
   return res.status(200).send({
      success:true,
      products
    })
  } catch (error) {
    console.log(error);
    return res.status(400).send({
      success: false,
      message: "Error while getting similarproduct list",
      error,
    });
  }
}
export let categoryproduct=async(req,res)=>{
  try {
    let category=await categorymodel.findOne({slug:req.params.slug})
    let products=(await productmodel.find({category}).select('-photo').populate('category'))
    return res.status(200).send({
      success:true,
      category,
      products
    })
    } catch (error) {
    console.log(error);
    return res.status(400).send({
      success: false,
      message: "Error while getting Categoryproduct ",
      error,
    });
  }
}
//payment gateway api
export let braintreetoken=async(req,res)=>{
  try {
    gateway.clientToken.generate({},(err,result)=>{ //gateway dfined in the top of the controller page
      if(err){
        res.status(500).send(err)
      }else{
        res.status(200).send(result)
      }
    })
  } catch (error) {
    console.log(error);
    
  }
}
//payments
export let braintreepayment=async(req,res)=>{
  try {
    let {cart,nonce}=req.body // nonce is by default api of breaintree whereas cart is coming from client
    let total=0
    cart.map((ele)=>{
      return total+=ele.price
    })
    let newtransaction=gateway.transaction.sale({
      amount:total,
      paymentMethodNonce:nonce,//contains shipping details
      options:{
        submitForSettlement:true
      }
    },
    function(err,result){
      if(result){
        let order=new ordermodel({
          products:cart,
          payment:result,
          buyer:req?.data?._id
        }).save()
        res.json({ok:true})
      }else{
        res.status(500).send(err)
      }
    }
  )
  } catch (error) {
    console.log(error);
    
  }
}

