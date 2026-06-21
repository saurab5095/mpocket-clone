import { useState } from "react";
import "./App.css";

import ActiveLoanCard from "./components/ActiveLoanCard";
import ClosedLoanCard from "./components/ClosedLoanCard";
import BottomNav from "./components/BottomNav";

import { activeLoans, closedLoans } from "./data/loans";

function App() {

  const [activeTab, setActiveTab] = useState("active");

  return (
    <div className="app">

      {/* Header */}
      <div className="header">
        <h2>Loans</h2>
      </div>

      {/* Tabs */}
      <div className="tabs">

        <button
          className={activeTab === "active" ? "active-tab" : ""}
          onClick={() => setActiveTab("active")}
        >
          Active
        </button>

        <button
          className={activeTab === "closed" ? "active-tab" : ""}
          onClick={() => setActiveTab("closed")}
        >
          Closed
        </button>

        <button
          className={activeTab === "requests" ? "active-tab" : ""}
          onClick={() => setActiveTab("requests")}
        >
          Requests
        </button>

      </div>

      {/* Filter Bar - Only for Closed Tab */}
      {activeTab === "closed" && (
        <div className="filter-bar">
          <span>Tap to apply filter</span>
          <span>›</span>
        </div>
      )}

      {/* Info Banner - Only for Active Tab */}
      {activeTab === "active" && (
        <div className="info-banner">
          <h4>Unable to pay from this device?</h4>
          <p>Pay via web link from any device</p>
          <button>Click Here</button>
        </div>
      )}

      {/* Active Loans */}
      {activeTab === "active" &&
        activeLoans.map((loan) => (
          <ActiveLoanCard
            key={loan.id}
            loan={loan}
          />
        ))
      }

      {/* Closed Loans */}
      {activeTab === "closed" &&
        closedLoans.map((loan, index) => (
          <ClosedLoanCard
            key={index}
            loan={loan}
          />
        ))
      }

      {/* Requests */}
      {activeTab === "requests" && (
        <div className="empty-state">
          No Requests Found
        </div>
      )}
    <BottomNav />

    </div>
  );
}

export default App;