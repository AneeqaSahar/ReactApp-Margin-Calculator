import React, { useState } from "react";
import "./App.css";

const amazonTheme = {
  primary: "#232F3E",
  accent: "#FF9900",
  bg: "#fff",
  danger: "#e53935",
  dangerLight: "#fff5f5",
  success: "#4CAF50",
  successLight: "#e6faeb",
  light: "#F3F6FA",
  panel: "#F7FAFE",
  text: "#232F3E",
  card1: "#F3F8FB",
  card2: "#EFF6F7",
  card3: "#FFF3E0"
};

function TopNav() {
  return (
    <nav
      style={{
        width: "100%",
        background: amazonTheme.primary,
        color: amazonTheme.bg,
        padding: "0.7rem 0",
        fontSize: "1.25rem",
        fontWeight: 700,
        letterSpacing: ".02em",
        marginBottom: "2.2rem",
        boxShadow: "0 2px 10px 0 rgba(40,61,77,.065)",
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      Leverify - Amazon Wholesale
    </nav>
  );
}

function SectionBriefing() {
  return (
    <section className="fba-briefing-card" style={{
      margin: '0 auto 2.1rem auto',
      maxWidth: 730,
      padding: '1.7rem 2.1rem 1.5rem 2.1rem',
      background: 'linear-gradient(108deg, #F8FAFE 79%, #FFF5DC 100%)',
      border: `1.5px solid #FF990033`,
      borderRadius: 16,
      boxShadow: '0 3px 15px 0 rgba(36,57,79,.045)',
    }}>
      <h2 style={{
        fontWeight: 800,
        fontSize: '1.2rem',
        color: amazonTheme.primary,
        margin: '0 0 0.8rem 0'
      }}>How Margin Calculation Works</h2>
      <div style={{ fontSize: '1.08rem', color: amazonTheme.text }}>
        Calculating margins for Amazon FBA wholesale is vital for ensuring your business remains profitable.<br />
        Enter your costs, Amazon fees, selling price, and taxes to see key metrics:<br />
        <ul style={{ paddingLeft: 18, marginTop: 6, marginBottom: 12 }}>
          <li>Unit Margin: Profit and margin percent per product sold</li>
          <li>Net Profit: Total profit for the whole order (quantity matters!)</li>
          <li>ROI &amp; Gross Profit: Understand your total return and growth room</li>
        </ul>
        Below, your results will help you decide whether to proceed—based on your business strategy for either Forecast or Growth orders.
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        marginTop: "4rem",
        width: "100%",
        padding: "1.25rem 0",
        background: amazonTheme.primary,
        color: amazonTheme.bg,
        textAlign: "center",
        fontSize: ".99rem"
      }}
    >
      &copy; {new Date().getFullYear()} Leverify. Amazon FBA Margin Calculator. All rights reserved.
    </footer>
  );
}

function ResultCard({ title, value, color, description }) {
  return (
    <div className="fba-individual-result-card" style={{
      flex: 1,
      background: `linear-gradient(98deg, #F8FAFE 70%, #FFF4E1 100%)`,
      boxShadow: "0 4px 18px 0 rgba(170,190,210,0.09)",
      borderRadius: 12,
      padding: '1.25rem 1rem 1.2rem 1rem',
      margin: '0 12px',
      minWidth: 180,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ color: amazonTheme.primary, fontWeight: 700, fontSize: '1.13rem', marginBottom: 6 }}>{title}</div>
      <div style={{ color: color || amazonTheme.text, fontWeight: 900, fontSize: '1.3rem', marginBottom: 2 }}>{value}</div>
      <div style={{ fontSize: '.98rem', color: '#454e55', opacity: .85, textAlign: 'center' }}>{description}</div>
    </div>
  );
}

function DecisionCard({ decision, marginOne }) {
  // Style the message card with different background according to decision color
  const isGood = decision.label === 'Good to Proceed';
  return (
    <div style={{
      borderRadius: 12,
      padding: '1.13rem 1rem 1.13rem 1rem',
      margin: '0 12px',
      fontWeight: 900,
      textAlign: 'center',
      background: isGood ? amazonTheme.successLight : amazonTheme.dangerLight,
      color: decision.color,
      boxShadow: '0 3px 14px 0 rgba(34,60,80,0.06)',
      fontSize: '1.22rem'
    }}>
      {decision.label} (Unit Margin: {marginOne.toFixed(2)}%)
    </div>
  );
}

function Calculator() {
  const [inputs, setInputs] = useState({
    cost: "",
    shipping: "",
    fees: "",
    price: "",
    taxes: "",
    quantity: "1",
    orderType: "Forecast order"
  });
  const [results, setResults] = useState(null);

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const calculate = (e) => {
    e.preventDefault();
    const cost = Number(inputs.cost) || 0;
    const shipping = Number(inputs.shipping) || 0;
    const fees = Number(inputs.fees) || 0;
    const price = Number(inputs.price) || 0;
    const taxes = Number(inputs.taxes) || 0;
    const quantity = Math.max(1, Number(inputs.quantity) || 1);
    const totalCostOne = cost + shipping + fees + taxes;
    const profitOne = price - totalCostOne;
    const marginOne = price ? (profitOne / price) * 100 : 0;
    const grossProfit = (price * quantity) - (totalCostOne * quantity);
    const netProfit = profitOne * quantity;
    const netMargin = (price * quantity) > 0 ? (netProfit / (price * quantity)) * 100 : 0;
    const grossMargin = (price * quantity) > 0 ? ((price*quantity - cost*quantity) / (price * quantity)) * 100 : 0;
    setResults({
      profitOne,
      marginOne,
      netProfit,
      grossProfit,
      netMargin,
      grossMargin
    });
  };

  let decision = null;
  if (results) {
    if (inputs.orderType === "Forecast order") {
      decision = results.marginOne >= 12
        ? { label: "Good to Proceed", color: amazonTheme.success }
        : { label: "Avoid to proceed", color: amazonTheme.danger };
    } else if (inputs.orderType === "Growth order") {
      decision = results.marginOne >= 14
        ? { label: "Good to Proceed", color: amazonTheme.success }
        : { label: "Avoid to proceed", color: amazonTheme.danger };
    }
  }

  return (
    <div className="fba-flex-wrap" style={{display:'flex', flexWrap:'wrap', alignItems:'flex-start', justifyContent:'center', gap:'2.5rem', maxWidth:950, margin:'2.7rem auto 2.7rem auto'}}>
      {/* Calculator form panel */}
      <div className="fba-calc-form-panel" style={{
        background: amazonTheme.card1,
        maxWidth: 370,
        minWidth: 310,
        boxShadow: "0 4px 25px 0 rgba(50, 70, 100, 0.07)",
        borderRadius: 14,
        padding: '1.8rem 1.5rem 2.2rem 1.5rem'
      }}>
        <h2 style={{ color: amazonTheme.primary, fontWeight: 900, fontSize: "1.3rem", marginBottom: 4 }}>Amazon FBA Margin Calculator</h2>
        <form onSubmit={calculate}>
          <div className="form-row">
            <label>Order Type </label>
            <select
              name="orderType"
              value={inputs.orderType}
              onChange={handleChange}
              style={{
                width: "100%",
                marginBottom: "1.3rem",
                padding: ".48rem .5rem",
                borderRadius: 5,
                border: `1.5px solid ${amazonTheme.primary}`,
                fontSize: '1rem'
              }}
            >
              <option value="Forecast order">Forecast order</option>
              <option value="Growth order">Growth order</option>
            </select>
          </div>
          <div className="form-row">
            <label>Product Cost ($)</label>
            <input
              type="number"
              name="cost"
              value={inputs.cost}
              onChange={handleChange}
              min={0}
              step={0.01}
              style={{ width: "100%", marginBottom: 10, padding: ".47rem", borderRadius: 5, border: `1.5px solid ${amazonTheme.primary}` }}
              required
            />
          </div>
          <div className="form-row">
            <label>Shipping ($)</label>
            <input
              type="number"
              name="shipping"
              value={inputs.shipping}
              onChange={handleChange}
              min={0}
              step={0.01}
              style={{ width: "100%", marginBottom: 10, padding: ".47rem", borderRadius: 5, border: `1.5px solid ${amazonTheme.primary}` }}
              required
            />
          </div>
          <div className="form-row">
            <label>Amazon Fees ($)</label>
            <input
              type="number"
              name="fees"
              value={inputs.fees}
              onChange={handleChange}
              min={0}
              step={0.01}
              style={{ width: "100%", marginBottom: 10, padding: ".47rem", borderRadius: 5, border: `1.5px solid ${amazonTheme.primary}` }}
              required
            />
          </div>
          <div className="form-row">
            <label>Selling Price ($)</label>
            <input
              type="number"
              name="price"
              value={inputs.price}
              onChange={handleChange}
              min={0}
              step={0.01}
              style={{ width: "100%", marginBottom: 10, padding: ".47rem", borderRadius: 5, border: `1.5px solid ${amazonTheme.primary}` }}
              required
            />
          </div>
          <div className="form-row">
            <label>Taxes ($)</label>
            <input
              type="number"
              name="taxes"
              value={inputs.taxes}
              onChange={handleChange}
              min={0}
              step={0.01}
              style={{ width: "100%", marginBottom: 10, padding: ".47rem", borderRadius: 5, border: `1.5px solid ${amazonTheme.primary}` }}
              required
            />
          </div>
          <div className="form-row">
            <label>Order Quantity</label>
            <input
              type="number"
              name="quantity"
              value={inputs.quantity}
              onChange={handleChange}
              min={1}
              step={1}
              style={{ width: "100%", marginBottom: 14, padding: ".47rem", borderRadius: 5, border: `1.5px solid ${amazonTheme.primary}` }}
              required
            />
          </div>
          <button
            type="submit"
            style={{
              margin: "1.5rem auto 0 auto",
              background: amazonTheme.accent,
              color: amazonTheme.primary,
              border: "none",
              padding: ".82rem 2.2rem",
              borderRadius: 6,
              fontWeight: 700,
              fontSize: "1.11rem",
              cursor: "pointer",
              width: "100%",
              boxShadow: "0 2px 7px 0 rgba(240,160,30,0.07)"
            }}
            >
            Calculate
          </button>
        </form>
      </div>
      {/* Output/result window: vertical card alignment */}
      <div className="fba-output-multi-card-panel" style={{
        display: 'flex', flexDirection: 'column', gap: 20, minWidth: 220, flex:1, maxWidth: 460, alignSelf:'stretch', justifyContent:'flex-start', marginTop:0
      }}>
        <h2 style={{ color: amazonTheme.primary, fontWeight: 900, fontSize: "1.2rem", marginBottom: 8 }}>Calculation Results</h2>
        {!results && <div style={{color:amazonTheme.text, opacity:0.50, paddingLeft:4}}>Results will appear here once you calculate.</div>}
        {results && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ResultCard
              title="Net Margin"
              value={`${results.netMargin.toFixed(2)}%`}
              color={results.netMargin >= 0 ? amazonTheme.success : amazonTheme.danger}
              description="Total net margin for the whole order."
            />
            <ResultCard
              title="Gross Margin"
              value={`${results.grossMargin.toFixed(2)}%`}
              color={results.grossMargin >= 0 ? amazonTheme.success : amazonTheme.danger}
              description="Margin after subtracting only product cost."
            />
            <ResultCard
              title="Net Profit"
              value={`$${results.netProfit.toFixed(2)}`}
              color={results.netProfit >= 0 ? amazonTheme.success : amazonTheme.danger}
              description="Total profit after all expenses."
            />
            {decision && (
              <DecisionCard decision={decision} marginOne={results.marginOne} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <div style={{ background: amazonTheme.light, minHeight: '100vh' }}>
      <TopNav />
      <SectionBriefing />
      <Calculator />
      <Footer />
    </div>
  );
}

export default App;
