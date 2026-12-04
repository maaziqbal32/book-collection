import dbConnect from "../../../lib/dbConnect.js";
import Book from "../../../models/Book.js";

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  switch (method) {
    case "GET":
      try {
        const books = await Book.find({});
        res.status(200).json({ success: true, data: books });
      } catch (error) {
        console.error(error);
        res.status(400).json({ success: false });
      }
      break;
    case "POST":
      try {
        const book = await Book.create(req.body);
        res.status(201).json({ success: true, data: book });
      } catch (error) {
        console.error(error);
        res.status(400).json({ success: false });
      }
      break;
    default:
      console.error("Invalid method");
      res.status(400).json({ success: false });
  }
}
