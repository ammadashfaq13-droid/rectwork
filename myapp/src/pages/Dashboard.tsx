import React from "react";

function Dashboard() {
  return (
    <div className="page">
      <h2>Orders</h2>

      <table style={{ minWidth: "500px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>Sofa</td>
            <td>$200</td>
          </tr>

          <tr>
            <td>2</td>
            <td>Chair</td>
            <td>$80</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;