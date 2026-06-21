function ActiveLoanCard({loan}) {
  return (
    <div className="loan-card">

      <div className="overdue">
        Overdue by {loan.overdueDays} days
      </div>

      <div className="card-content">

        <div className="card-grid">

  <div>
    <small>Overdue Amount</small>
    <p>
      <strike>₹{loan.originalAmount}</strike>
      {" "}
      ₹{loan.overdueAmount}
    </p>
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

      <div className="btn-row">
        <button>View Details</button>
        <button className="pay-btn">
          Pay Overdue
        </button>
      </div>

      <div className="waiver">
        A waiver of ₹{loan.waiver}
      </div>

    </div>
  );
}

export default ActiveLoanCard;