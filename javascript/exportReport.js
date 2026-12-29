const fs = require("fs");

const HEADERS = ["order_id", "customer", "total", "status"];

function toCsvRow(order) {
  return [order.id, order.customer, order.total, order.status].join(",");
}

function exportReport(orders, outputPath) {
  const lines = [HEADERS.join(","), ...orders.map(toCsvRow)];
  fs.writeFileSync(outputPath, lines.join("\n") + "\n", "utf8");
  return lines.length - 1;
}

module.exports = { exportReport };
