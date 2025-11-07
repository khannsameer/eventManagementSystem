// frontend/src/pages/MembershipForm.jsx
import React, { useState } from "react";
import api from "../../api/axios";

export default function MembershipForm({ mode = "add" }) {
  const [membershipNumber, setMembershipNumber] = useState("");
  const [userId, setUserId] = useState("");
  const [duration, setDuration] = useState(6);
  const [action, setAction] = useState("extend");

  async function handleAdd(e) {
    e.preventDefault();
    try {
      await api.post("/admin/membership/add", {
        membershipNumber,
        userId,
        durationMonths: Number(duration),
      });
      alert("Membership added");
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();
    try {
      if (action === "cancel") {
        await api.put("/admin/membership/update", {
          membershipNumber,
          action: "cancel",
        });
      } else {
        await api.put("/admin/membership/update", {
          membershipNumber,
          action: "extend",
          extendMonths: 6,
        });
      }
      alert("Membership updated");
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h3>{mode === "add" ? "Add Membership" : "Update Membership"}</h3>
      <form onSubmit={mode === "add" ? handleAdd : handleUpdate}>
        <div>
          <input
            placeholder="Membership Number"
            value={membershipNumber}
            onChange={(e) => setMembershipNumber(e.target.value)}
            required
          />
        </div>
        {mode === "add" && (
          <>
            <div>
              <input
                placeholder="User ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
              />
            </div>
            <div>
              <label>
                <input
                  type="radio"
                  checked={Number(duration) === 6}
                  onChange={() => setDuration(6)}
                />{" "}
                6 months
              </label>
              <label>
                <input
                  type="radio"
                  checked={Number(duration) === 12}
                  onChange={() => setDuration(12)}
                />{" "}
                1 year
              </label>
              <label>
                <input
                  type="radio"
                  checked={Number(duration) === 24}
                  onChange={() => setDuration(24)}
                />{" "}
                2 years
              </label>
            </div>
          </>
        )}
        {mode === "update" && (
          <div>
            <label>
              <input
                type="radio"
                name="action"
                checked={action === "extend"}
                onChange={() => setAction("extend")}
              />{" "}
              Extend (default 6 months)
            </label>
            <label>
              <input
                type="radio"
                name="action"
                checked={action === "cancel"}
                onChange={() => setAction("cancel")}
              />{" "}
              Cancel
            </label>
          </div>
        )}
        <button type="submit">
          {mode === "add" ? "Add Membership" : "Update Membership"}
        </button>
      </form>
    </div>
  );
}
