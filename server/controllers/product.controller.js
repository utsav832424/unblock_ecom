import pool from "../config/db.js";

export const addProduct = async (req, res) => {
  try {
    const { product_name, price, description, category, stock } = req.body;

    const product_image = req.file ? req.file.path : null;

    const role = req.user.role;
    if (role != "admin") {
      res.status(401).json({ message: "Unauthorized to add product" });
    }
    await pool.query(
      "INSERT INTO product (product_image, product_name, description, price , category, stock) VALUES ($1, $2, $3, $4, $5, $6)",
      [product_image, product_name, description, price, category, stock],
    );
    res.status(201).json({ message: "Product added successfully" });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ message: "Error adding product" });
  }
};

export const editPoduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { product_name, price, description, category, stock } = req.body;
    const product_image = req.file ? req.file.path : null;

    const role = req.user.role;
    if (role != "admin") {
      res.status(401).json({ message: "Unauthorized to edit product" });
    }

    const existingProduct = await pool.query(
      "SELECT * FROM product WHERE id = $1",
      [id],
    );
    if (existingProduct.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    await pool.query(
      "UPDATE product SET product_image = COALESCE($1, product_image), product_name = COALESCE($2, product_name), description = COALESCE($3, description), price = COALESCE($4, price), category = COALESCE($5, category), stock = COALESCE($6, stock) WHERE id = $7",
      [product_image, product_name, description, price, category, stock, id],
    );
    res.status(200).json({ message: "Product updated successfully" });
  } catch (error) {
    console.error("Error editing product:", error);
    res.status(500).json({ message: "Error editing product" });
  }
};
