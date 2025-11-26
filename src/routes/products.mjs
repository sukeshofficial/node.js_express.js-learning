import { Router } from "express";
import { getParamsId } from "../utils/middlewares.mjs";
import { products } from "../utils/constants.mjs";

const router = Router();

router.get("/api/products/", (req, res) => {
    const {query: { filter, value }} = req;
    if (filter && value) {
      return res.send(
        products.filter((product) =>
          product[filter].toLowerCase().includes(value)
        )
      );
    }
    res.send(products);
});
  
router.get("/api/products/:id", getParamsId, (req, res) => {
    const id = req.id;
    const product = products.find((product) => product.id === id);
    if (product) {
      return res.send(product);
    }
    res.status(404).send({ msg: "Product Not Found" });
});

export default router;