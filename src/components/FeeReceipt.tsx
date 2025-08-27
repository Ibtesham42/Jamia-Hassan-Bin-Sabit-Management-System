import React from 'react';
import { X, Printer, Download } from 'lucide-react';
import { FeeRecord } from '../types';
import { printElement } from '../utils/print';

interface FeeReceiptProps {
  record: FeeRecord;
  onClose: () => void;
}

const FeeReceipt: React.FC<FeeReceiptProps> = ({ record, onClose }) => {
  const handlePrint = () => {
    printElement('receipt-content', `Fee Receipt - ${record.rollNumber} - ${record.month} ${record.year}`);
  };

  const receiptDate = new Date().toLocaleDateString('en-IN');
  const receiptNumber = `RCP${Date.now().toString().slice(-8)}`;

  const renderReceiptCopy = (copyType: string) => (
    <div style={{ padding: '2rem', background: 'white', minHeight: '100vh' }}>
      {/* Receipt Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '2px solid #333', paddingBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <img
            src="/logo-placeholder.svg"
            alt="School Logo"
            style={{ width: '80px', height: '80px' }}
          />
        </div>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#2c3e50',
          margin: '0 0 0.5rem 0'
        }}>
          Jamia Hassan Bin Sabit (RZ.)
        </h1>
        <p style={{
          fontSize: '1rem',
          color: '#7f8c8d',
          margin: '0 0 0.5rem 0'
        }}>
          Wadi-e-Aman Eidgah Mohalla, Ekhatha, Madhubani Bihar
        </p>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#3498db',
          margin: '1rem 0 0 0'
        }}>
          FEE RECEIPT
        </h2>
        <div style={{
          fontSize: '1rem',
          fontWeight: '600',
          color: '#e74c3c',
          margin: '0.5rem 0',
          padding: '0.5rem',
          border: '2px solid #e74c3c',
          borderRadius: '4px',
          display: 'inline-block'
        }}>
          {copyType}
        </div>
      </div>

      {/* Receipt Details */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Receipt No:</strong> {receiptNumber}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Date:</strong> {receiptDate}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Payment Date:</strong> {new Date(record.paymentDate).toLocaleDateString('en-IN')}
          </div>
        </div>
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Academic Year:</strong> {record.year}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Month:</strong> {record.month}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Status:</strong>
            <span style={{
              marginLeft: '0.5rem',
              padding: '0.25rem 0.5rem',
              borderRadius: '4px',
              background: record.status === 'Paid' ? '#d5f4e6' : '#fef9e7',
              color: record.status === 'Paid' ? '#27ae60' : '#f39c12',
              fontWeight: '500'
            }}>
              {record.status}
            </span>
          </div>
        </div>
      </div>

      {/* Student Information */}
      <div style={{
        background: '#f8f9fa',
        padding: '1.5rem',
        borderRadius: '8px',
        marginBottom: '2rem'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#2c3e50',
          marginBottom: '1rem'
        }}>
          Student Details
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem'
        }}>
          <div>
            <strong>Name:</strong> {record.studentName}
          </div>
          <div>
            <strong>Roll Number:</strong> {record.rollNumber}
          </div>
          <div>
            <strong>Class:</strong> {record.className}
          </div>
        </div>
      </div>

      {/* Fee Breakdown */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#2c3e50',
          marginBottom: '1rem'
        }}>
          Fee Breakdown
        </h3>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          border: '1px solid #ddd'
        }}>
          <thead>
            <tr style={{ background: '#f8f9fa' }}>
              <th style={{
                padding: '0.75rem',
                textAlign: 'left',
                border: '1px solid #ddd',
                fontWeight: '600'
              }}>
                Particulars
              </th>
              <th style={{
                padding: '0.75rem',
                textAlign: 'right',
                border: '1px solid #ddd',
                fontWeight: '600'
              }}>
                Amount (₹)
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                Monthly Fees
              </td>
              <td style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>
                {record.monthlyFees.toLocaleString('en-IN')}
              </td>
            </tr>
            {record.hostelFees > 0 && (
              <tr>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                  Hostel Fees
                </td>
                <td style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>
                  {record.hostelFees.toLocaleString('en-IN')}
                </td>
              </tr>
            )}
            <tr style={{ background: '#f8f9fa', fontWeight: '600' }}>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                Total Amount
              </td>
              <td style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>
                {record.totalFees.toLocaleString('en-IN')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Payment Information */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#2c3e50',
          marginBottom: '1rem'
        }}>
          Payment Information
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem'
        }}>
          <div>
            <strong>Payment Mode:</strong> {record.paymentMode}
          </div>
          {record.transactionId && (
            <div>
              <strong>Transaction ID:</strong> {record.transactionId}
            </div>
          )}
          {record.bankDetails && (
            <div style={{ gridColumn: '1 / -1' }}>
              <strong>Bank Details:</strong> {record.bankDetails}
            </div>
          )}
          <div>
            <strong>Amount Paid:</strong> ₹{record.totalFees.toLocaleString('en-IN')}
          </div>
          <div>
            <strong>Payment Status:</strong> {record.status}
          </div>
        </div>
      </div>

      {/* Amount in Words */}
      <div style={{
        background: '#f8f9fa',
        padding: '1rem',
        borderRadius: '8px',
        marginBottom: '2rem'
      }}>
        <strong>Amount in Words:</strong> {numberToWords(record.totalFees)} Rupees Only
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'end',
        marginTop: '3rem',
        paddingTop: '2rem',
        borderTop: '1px solid #ddd'
      }}>
        <div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#7f8c8d' }}>
            This is a computer generated receipt.
          </p>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#7f8c8d' }}>
            Receipt generated on: {receiptDate}
          </p>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', fontWeight: '600', color: '#e74c3c' }}>
            Copy: {copyType}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            borderTop: '1px solid #333',
            paddingTop: '0.5rem',
            minWidth: '200px'
          }}>
            <strong>Authorized Signature</strong>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '800px' }}>
        <div className="modal-header no-print">
          <h2 className="modal-title">Fee Receipt</h2>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" onClick={handlePrint}>
              <Printer size={16} />
              Print Receipt
            </button>
            <button className="btn-icon" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="modal-content">
          <div id="receipt-content" style={{ padding: '2rem', background: 'white' }}>
            {/* Receipt Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '2px solid #333', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                <img
                  src="/logo-placeholder.svg"
                  alt="School Logo"
                  style={{ width: '80px', height: '80px' }}
                />
              </div>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#2c3e50',
                margin: '0 0 0.5rem 0'
              }}>
                Jamia Hassan Bin Sabit (RZ.)
              </h1>
              <p style={{ 
                fontSize: '1rem', 
                color: '#7f8c8d', 
                margin: '0 0 0.5rem 0' 
              }}>
                Wadi-e-Aman Eidgah Mohalla, Ekhatha, Madhubani Bihar
              </p>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '600', 
                color: '#3498db', 
                margin: '1rem 0 0 0' 
              }}>
                FEE RECEIPT
              </h2>
            </div>

            {/* Receipt Details */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '2rem', 
              marginBottom: '2rem' 
            }}>
              <div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Receipt No:</strong> {receiptNumber}
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Date:</strong> {receiptDate}
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Payment Date:</strong> {new Date(record.paymentDate).toLocaleDateString('en-IN')}
                </div>
              </div>
              <div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Academic Year:</strong> {record.year}
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Month:</strong> {record.month}
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <strong>Status:</strong> 
                  <span style={{ 
                    marginLeft: '0.5rem',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    background: record.status === 'Paid' ? '#d5f4e6' : '#fef9e7',
                    color: record.status === 'Paid' ? '#27ae60' : '#f39c12',
                    fontWeight: '500'
                  }}>
                    {record.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Student Information */}
            <div style={{ 
              background: '#f8f9fa', 
              padding: '1.5rem', 
              borderRadius: '8px', 
              marginBottom: '2rem' 
            }}>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600', 
                color: '#2c3e50', 
                marginBottom: '1rem' 
              }}>
                Student Details
              </h3>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '1rem' 
              }}>
                <div>
                  <strong>Name:</strong> {record.studentName}
                </div>
                <div>
                  <strong>Roll Number:</strong> {record.rollNumber}
                </div>
                <div>
                  <strong>Class:</strong> {record.className}
                </div>
              </div>
            </div>

            {/* Fee Breakdown */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600', 
                color: '#2c3e50', 
                marginBottom: '1rem' 
              }}>
                Fee Breakdown
              </h3>
              <table style={{ 
                width: '100%', 
                borderCollapse: 'collapse',
                border: '1px solid #ddd'
              }}>
                <thead>
                  <tr style={{ background: '#f8f9fa' }}>
                    <th style={{ 
                      padding: '0.75rem', 
                      textAlign: 'left', 
                      border: '1px solid #ddd',
                      fontWeight: '600'
                    }}>
                      Particulars
                    </th>
                    <th style={{ 
                      padding: '0.75rem', 
                      textAlign: 'right', 
                      border: '1px solid #ddd',
                      fontWeight: '600'
                    }}>
                      Amount (₹)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                      Monthly Fees
                    </td>
                    <td style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>
                      {record.monthlyFees.toLocaleString('en-IN')}
                    </td>
                  </tr>
                  {record.hostelFees > 0 && (
                    <tr>
                      <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                        Hostel Fees
                      </td>
                      <td style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>
                        {record.hostelFees.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  )}
                  <tr style={{ background: '#f8f9fa', fontWeight: '600' }}>
                    <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                      Total Amount
                    </td>
                    <td style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>
                      {record.totalFees.toLocaleString('en-IN')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Payment Information */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600', 
                color: '#2c3e50', 
                marginBottom: '1rem' 
              }}>
                Payment Information
              </h3>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '1rem' 
              }}>
                <div>
                  <strong>Payment Mode:</strong> {record.paymentMode}
                </div>
                {record.transactionId && (
                  <div>
                    <strong>Transaction ID:</strong> {record.transactionId}
                  </div>
                )}
                {record.bankDetails && (
                  <div style={{ gridColumn: '1 / -1' }}>
                    <strong>Bank Details:</strong> {record.bankDetails}
                  </div>
                )}
                <div>
                  <strong>Amount Paid:</strong> ₹{record.totalFees.toLocaleString('en-IN')}
                </div>
                <div>
                  <strong>Payment Status:</strong> {record.status}
                </div>
              </div>
            </div>

            {/* Amount in Words */}
            <div style={{ 
              background: '#f8f9fa', 
              padding: '1rem', 
              borderRadius: '8px', 
              marginBottom: '2rem' 
            }}>
              <strong>Amount in Words:</strong> {numberToWords(record.totalFees)} Rupees Only
            </div>

            {/* Footer */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'end',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid #ddd'
            }}>
              <div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#7f8c8d' }}>
                  This is a computer generated receipt.
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#7f8c8d' }}>
                  Receipt generated on: {receiptDate}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ 
                  borderTop: '1px solid #333', 
                  paddingTop: '0.5rem',
                  minWidth: '200px'
                }}>
                  <strong>Authorized Signature</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer no-print">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary" onClick={handlePrint}>
            <Printer size={16} />
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

// Helper function to convert numbers to words
function numberToWords(num: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

  if (num === 0) return 'Zero';

  function convertHundreds(n: number): string {
    let result = '';
    
    if (Math.floor(n / 100) > 0) {
      result += ones[Math.floor(n / 100)] + ' Hundred ';
      n %= 100;
    }
    
    if (n >= 10 && n < 20) {
      result += teens[n - 10] + ' ';
    } else {
      if (Math.floor(n / 10) > 0) {
        result += tens[Math.floor(n / 10)] + ' ';
      }
      if (n % 10 > 0) {
        result += ones[n % 10] + ' ';
      }
    }
    
    return result;
  }

  let result = '';
  let crores = Math.floor(num / 10000000);
  let lakhs = Math.floor((num % 10000000) / 100000);
  let thousands = Math.floor((num % 100000) / 1000);
  let hundreds = num % 1000;

  if (crores > 0) {
    result += convertHundreds(crores) + 'Crore ';
  }
  if (lakhs > 0) {
    result += convertHundreds(lakhs) + 'Lakh ';
  }
  if (thousands > 0) {
    result += convertHundreds(thousands) + 'Thousand ';
  }
  if (hundreds > 0) {
    result += convertHundreds(hundreds);
  }

  return result.trim();
}

export default FeeReceipt;
