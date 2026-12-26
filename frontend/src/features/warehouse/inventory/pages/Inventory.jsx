import React, { useState } from "react";
import "../style/inventory.scss";

const actions = ["Add inventory", "Decrease inventory", "Transfer inventory", "SKU conversion V2", "Create finished SKU"];

// ---------- Dummy data ----------
const product = {
  productId: 130858,
  productName: "Frozen Chicken Breast Boneless Skinless, 2 Kg Pack",
  unit: "Count",
  sellable: 111,
  physical: 111,
  blocked: 0,
  pendingPutaway: 0,
};

const bins = [
  { id: 1, binCode: "RTSD-C-0-2", zone: "Frozen Room", type: "NORMAL", subType: "JIT_NORMAL", batch: "NA", status: "ACTIVE", qty: 103, reserved: 0, expiry: "13 Aug 2027", cost: 540 },
  { id: 2, binCode: "RTSD-C-0-2", zone: "Frozen Room", type: "NORMAL", subType: "JIT_NORMAL", batch: "1308581787925539", status: "ACTIVE", qty: 2, reserved: 0, expiry: "28 Aug 2027", cost: 540 },
  { id: 3, binCode: "RTSD-A-0-1", zone: "Frozen Room", type: "NORMAL", subType: "JIT_NORMAL", batch: "1308581786361469", status: "ACTIVE", qty: 6, reserved: 0, expiry: "23 Aug 2027", cost: 600 },
];

const inwards = [
  { id: 1, date: "20 Dec 2026", batch: "1308581787925539", qty: 2, expiry: "28 Aug 2027", receivedBy: "Ramesh" },
  { id: 2, date: "18 Dec 2026", batch: "1308581786361469", qty: 6, expiry: "23 Aug 2027", receivedBy: "Suresh" },
];

// [heading, data key]
const productColumns = [
  ["Product number", "productId"], ["Product name", "productName"], ["Unit", "unit"],
  ["Total sellable inventory", "sellable"], ["Physical warehouse inventory", "physical"],
  ["Blocked inventory", "blocked"], ["Pending putaway", "pendingPutaway"],
];

const binColumns = [
  ["Bin number", "binCode"], ["Zone", "zone"], ["Type", "type"], ["Sub type", "subType"],
  ["Batch number", "batch"], ["Status", "status"], ["Quantity", "qty"],
  ["Reserved qty", "reserved"], ["Expiry date", "expiry"], ["Cost price", "cost"],
];

const inwardColumns = [
  ["Inward date", "date"], ["Batch number", "batch"], ["Quantity", "qty"],
  ["Expiry date", "expiry"], ["Received by", "receivedBy"],
];

const Table = ({ columns, rows, rowKey }) => (
  <div className="inventory-table">
    <table>
      <thead>
        <tr>{columns.map(([label, key]) => <th key={key}>{label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[rowKey]}>
            {columns.map(([, key]) => <td key={key} data-col={key}>{row[key]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Inventory = () => {
  const [form, setForm] = useState({ warehouse: "WH-MUM3", productName: "", productNumber: "" });

  // two-way binding
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: search logic
    console.log(form);
  };

  return (
    <div className="inventory-page">
      <form className="inventory-search" onSubmit={handleSearch}>
        <label className="inventory-field inventory-field--warehouse">
          Warehouse
          <select name="warehouse" value={form.warehouse} onChange={handleChange}>
            <option value="WH-MUM3">WH-MUM3 (Mumbai)</option>
          </select>
        </label>

        <div className="inventory-search__row">
          <label className="inventory-field">
            Search product name
            <input type="text" name="productName" value={form.productName} onChange={handleChange} />
          </label>
          <span className="inventory-search__or">or</span>
          <label className="inventory-field">
            Search product number
            <input type="text" inputMode="numeric" name="productNumber" value={form.productNumber} onChange={handleChange} />
          </label>
          <button type="submit" className="inventory-btn">Search</button>
        </div>
      </form>

      <div className="inventory-actions">
        {actions.map((label) => (
          <button type="button" key={label} className="inventory-btn">{label}</button>
        ))}
      </div>

      <Table columns={productColumns} rows={[product]} rowKey="productId" />

      <section>
        <h2>Bin details</h2>
        <Table columns={binColumns} rows={bins} rowKey="id" />
      </section>

      <section>
        <h2>Inward history</h2>
        <Table columns={inwardColumns} rows={inwards} rowKey="id" />
      </section>
    </div>
  );
};

export default Inventory;