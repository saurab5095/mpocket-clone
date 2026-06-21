function ClosedLoanCard({ loan }) {
  return (
    <div className="closed-loan-card">

      <div className="paid-banner">
        ✓ Paid on {loan.paidOn}
      </div>

      <div className="closed-grid">

        <div>
          <small>Total Amount Paid</small>
          <p>₹{loan.totalPaid}</p>
        </div>

        <div>
          <small>Loan Type</small>
          <p>{loan.loanType}</p>
        </div>

        <div>
          <small>Loan Amount</small>
          <p>₹{loan.loanAmount}</p>
        </div>

        <div>
          <small>Disbursed On</small>
          <p>{loan.disbursedOn}</p>
        </div>

      </div>

    </div>
  );
}

export default ClosedLoanCard;