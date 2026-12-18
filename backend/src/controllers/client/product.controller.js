import { PRODUCT_CATEGORIES, productMasterModel } from "../../models/operation/productMaster.model.js";

export async function getCustomerProductById(req,res,next) {
    const productId = req.params.productId

    const product = await productMasterModel.findOne({productId:productId})

    if(!product){
        return res.status(400).json({
            success:false,
            message:"Product not found By this Product Id"
        })
    }

    res.status(200).json({
        success:true,
        message:"Product Fetch Successfully",
        product
    })

}

export async function getCustomerProductByBrand(req, res, next) {
  try {
    const { brand } = req.body

    if (!brand) {
      return res.status(400).json({ success: false, message: "brand is required" })
    }

    const products = await productMasterModel.find({
      brand: new RegExp(brand, "i"),
    })

    res.status(200).json({ success: true, count: products.length, products })
  } catch (error) {
    next(error)
  }
}

export async function getSearchCustomerProducts(req, res, next) {
  try {
    const text = (req.body.search || "").trim()

    const sendProducts = (type, products, extra = {}) =>
      res.status(200).json({ success: true, type, count: products.length, products, ...extra })

    if (!text) {
      const products = await productMasterModel.find().limit(20)
      return sendProducts("default", products)
    }

    const words = text
      .split(/\s+/)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))

    const matchWord = (word) => {
      const regex = new RegExp(word, "i")
      return { $or: [{ name: regex }, { brand: regex }, { category: regex }] }
    }

    const conditions = words.map(matchWord)

    let products = await productMasterModel.find({ $and: conditions }).limit(30)
    if (products.length) return sendProducts("exact", products)

    products = await productMasterModel.find({ $or: conditions }).limit(30)
    if (products.length) return sendProducts("related", products)

    products = await productMasterModel.find().limit(20)
    return sendProducts("suggestion", products, {
      message: `"${text}" ke liye kuch nahi mila, ye products dekho`,
    })
  } catch (error) {
    next(error)
  }
}

export async function getCustomerProductsByCategory(req, res, next) {
  try {
    const category = (req.params.category || "").trim().toUpperCase()

    if (!PRODUCT_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "A valid category is required",
        categories: PRODUCT_CATEGORIES,
      })
    }

    const products = await productMasterModel.find({
      "classification.category": category,
      "status.active": true,
      "status.isDeleted": false,
    })

    return res.status(200).json({
      success: true,
      category,
      count: products.length,
      products,
    })
  } catch (error) {
    return next(error)
  }
}
