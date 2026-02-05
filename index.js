import mysql from "mysql2";
import express from "express";
import cors from "cors";

const server = express();
server.use(cors());
server.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "suba07",
  database: "senthoorbilling",
});


db.connect((err) => {
  if (err) {
    console.error("DB Connection Failed:", err);
  } else {
    console.log("DB Connected Successfully");
  }
});

server.post("/Registerinvoice", (req, res) => {
  const {
    
    
    InvoiceNo,
    DeliveryNote,
    Reference_No_Date,
    BuyersorderNo,
    DispatchTo,
    DispatchedThrough,
    Dated,
    OtherReferences,
    DeliveryNoteDated,
    Destination
  
  
  } = req.body;

  if (
    !InvoiceNo ||
    !DeliveryNote ||
    !Reference_No_Date||
    !BuyersorderNo ||
    !DispatchTo ||
    !DispatchedThrough ||
    !Dated ||
    !OtherReferences ||
    !DeliveryNoteDated ||
    !Destination
  ) 
    {
    return res.status(400).json({ message: "All fields required" });
    
  }

  const sql =
    "INSERT INTO senthoorinvoice (InvoiceNo,DeliveryNote,Reference_No_Date,BuyersorderNo,DispatchTo,DispatchedThrough,Dated,OtherReferences,DeliveryNoteDated, Destination) VALUES (?, ?, ?, ?, ?, ?,?,?,?,?)";

  db.query(sql, [InvoiceNo,DeliveryNote,Reference_No_Date,BuyersorderNo,DispatchTo,DispatchedThrough,Dated,OtherReferences,DeliveryNoteDated, Destination], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database Error" });
    }
    res.status(200).json({ message: "Register Successfully" });
  });
});

server.get("/invoiceget", (req, res) => {
  const sql = "SELECT * FROM senthoorinvoice";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database Error" });
    }
    res.status(200).json(results);
  });
});

server.put("/invoice/:InvoiceNo", (req, res) => {
  const invoiceNo = req.params.InvoiceNo;

  const {
    DeliveryNote,
    Reference_No_Date,
    BuyersorderNo,
    DispatchTo,
    DispatchedThrough,
    Dated,
    OtherReferences,
    DeliveryNoteDated,
    Destination
  } = req.body;

  const sql = `
    UPDATE senthoorinvoice
    SET
      DeliveryNote = ?,
      Reference_No_Date = ?,
      BuyersorderNo = ?,
      DispatchTo = ?,
      DispatchedThrough = ?,
      Dated = ?,
      OtherReferences = ?,
      DeliveryNoteDated = ?,
      Destination = ?
    WHERE InvoiceNo = ?
  `;

  db.query(
    sql,
    [
      DeliveryNote,
      Reference_No_Date,
      BuyersorderNo,
      DispatchTo,
      DispatchedThrough,
      Dated,
      OtherReferences,
      DeliveryNoteDated,
      Destination,
      invoiceNo
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
      }

      res.status(200).json({ message: "Invoice Updated Successfully" });
    }
  );
});

server.delete("/deleteinvoice/:InvoiceNo", (req, res) => {
  const invoiceNo = req.params.InvoiceNo;

  const sql = "DELETE from senthoorinvoice WHERE InvoiceNo = ?";

  db.query(sql, [invoiceNo], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database Error" });
    }

    if (result.affectedRows === 0) {
      return res.status(200).json({ message: "Invoice not found" });
    }

    res.json({ message: "Invoice Deleted Successfully" });
  });
});



server.post("/product", (req, res) => {
  const {name,description,qty,unitprice,amount} = req.body;

  if (!name || !description || !qty || !unitprice|| !amount) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql =
    "INSERT INTO invoiceproduct (name,description,qty,unitprice,amount) VALUES ( ?, ?, ?, ?, ?)";

  db.query(sql, [name,description,qty,unitprice,amount], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database Error" });
    }
    res.status(200).json({ message: "Register Successfully" });
  });
});

server.get("/product1", (req, res) => {
  const sql = "SELECT * FROM invoiceproduct";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database Error" });
    }
    res.status(200).json(results);
  });
});
server.put("/product3:", (req, res) => {
  const invoiceNo = req.params.InvoiceNo;

  const {
    name,description,qty,unitprice,amount
   
  } = req.body;

  const sql = `
    UPDATE invoiceproduct
    SET
      name=?,description=?,qty=?,unitprice=?,amount
  `;

  db.query(
    sql,
    [
      name,description,qty,unitprice,amount
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
      }

      res.status(200).json({ message: "Invoice Updated Successfully" });
    }
  );
});



server.listen(5001, () => {
  console.log("Server running on port 5001");
});
