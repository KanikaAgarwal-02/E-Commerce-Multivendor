import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateInvoice = (order) => {
  const doc = new PDFDocument();

  const filePath = path.join("invoices", `${order._id}.pdf`);
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(20).text("INVOICE", { align: "center" });
  doc.moveDown();

  order.items.forEach((item) => {
    doc.text(`${item.product.name} - ${item.quantity}`);
  });

  doc.text(`Total: ₹${order.totalAmount}`);
  doc.end();

  return filePath;
};