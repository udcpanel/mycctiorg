<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Payment Receipt</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        body {
            font-family: 'Inter', sans-serif;
            color: #4b5563;
            background-color: #f9fafb;
            line-height: 1.5;
            margin: 0;
            padding: 0;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 30px;
            background-color: white;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            border-radius: 12px;
        }
        
        .receipt-header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .logo-container {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 10px;
        }
        
        .logo {
            width: 40px;
            height: 40px;
            margin-right: 10px;
        }
        
        .institute-name {
            font-size: 18px;
            font-weight: 700;
            color: #111827;
            margin: 0;
        }
        
        .receipt-title {
            font-size: 24px;
            font-weight: 700;
            color: #111827;
            margin: 12px 0 6px;
            position: relative;
            display: inline-block;
        }
        
        .receipt-title:after {
            content: '';
            position: absolute;
            bottom: -8px;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 3px;
            background: linear-gradient(90deg, #4a90e2, #5ac8fa);
            border-radius: 2px;
        }
        
        .receipt-subtitle {
            font-size: 14px;
            color: #6b7280;
            margin-top: 15px;
        }
        
        .two-column-layout {
            display: flex;
            gap: 30px;
            margin-bottom: 30px;
        }
        
        .column {
            flex: 1;
        }
        
        .detail-group {
            margin-bottom: 12px;
        }
        
        .detail-label {
            font-size: 13px;
            font-weight: 500;
            color: #6b7280;
            margin-bottom: 3px;
            display: block;
        }
        
        .detail-value {
            font-size: 14px;
            font-weight: 500;
            color: #111827;
            padding: 6px 10px;
            background-color: #f9fafb;
            border-radius: 6px;
            border-left: 3px solid #4a90e2;
        }
        
        .payment-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        
        .payment-table th {
            text-align: left;
            padding: 10px 12px;
            background-color: #f3f4f6;
            color: #374151;
            font-weight: 600;
            font-size: 13px;
        }
        
        .payment-table td {
            padding: 12px;
            border-bottom: 1px solid #e5e7eb;
            font-size: 14px;
        }
        
        .payment-table tr:last-child td {
            border-bottom: none;
        }
        
        .text-right {
            text-align: right;
        }
        
        .total-row {
            background-color: #f8fafc;
        }
        
        .total-amount {
            font-size: 16px;
            font-weight: 700;
            color: #111827;
        }
        
        .status-badge {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 600;
            text-transform: capitalize;
        }
        
        .status-verified {
            background-color: #d1fae5;
            color: #065f46;
        }
        
        .status-pending {
            background-color: #fef3c7;
            color: #92400e;
        }
        
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #e5e7eb;
            font-size: 12px;
            color: #9ca3af;
        }
        
        .footer p {
            margin: 5px 0;
        }
        
        .watermark {
            position: absolute;
            bottom: 20px;
            right: 20px;
            opacity: 0.05;
            font-size: 120px;
            font-weight: 700;
            color: #4a90e2;
            pointer-events: none;
            user-select: none;
            z-index: -1;
        }
        
        .notes-section {
            margin-top: 20px;
            padding: 12px;
            background-color: #f8fafc;
            border-radius: 8px;
            border-left: 3px solid #4a90e2;
        }
        
        .notes-label {
            font-weight: 600;
            margin-bottom: 5px;
            display: block;
            color: #4b5563;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="receipt-header">
            <div class="logo-container">
                <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNEE5MEUyIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDJMMiA3bDEwIDUgMTAtNS0xMC01WiI+PC9wYXRoPjxwYXRoIGQ9Ik0yIDE3bDEwIDUgMTAtNSI+PC9wYXRoPjxwYXRoIGQ9Ik0yIDEybDEwIDUgMTAtNSI+PC9wYXRoPjwvc3ZnPg==" alt="Logo" class="logo">
                <h1 class="institute-name">Chittagong Computer Technology Institute</h1>
            </div>
            <h2 class="receipt-title">Payment Receipt</h2>
            <p class="receipt-subtitle">Transaction #{{ $payment->transaction_id }} | Issued: {{ date('d M Y, h:i A') }}</p>
        </div>

        <div class="two-column-layout">
            <!-- Left Column -->
            <div class="column">
                <div class="detail-group">
                    <span class="detail-label">Application Number</span>
                    <div class="detail-value">{{ $payment->application->application_number }}</div>
                </div>
                
                <div class="detail-group">
                    <span class="detail-label">Student Name</span>
                    <div class="detail-value">{{ $payment->application->name }}</div>
                </div>
                
                <div class="detail-group">
                    <span class="detail-label">Course Title</span>
                    <div class="detail-value">{{ $payment->application->course_title }}</div>
                </div>
                
                <div class="detail-group">
                    <span class="detail-label">Payment Method</span>
                    <div class="detail-value">{{ $payment->method }}</div>
                </div>
                
                @if($payment->method === 'Bank Transfer')
                <div class="detail-group">
                    <span class="detail-label">Account Number</span>
                    <div class="detail-value">{{ $payment->account_number }}</div>
                </div>
                @endif
                
                @if(in_array($payment->method, ['Bkash', 'Nagad', 'Rocket']))
                <div class="detail-group">
                    <span class="detail-label">Mobile Number</span>
                    <div class="detail-value">{{ $payment->mobile }}</div>
                </div>
                @endif
            </div>
            
            <!-- Right Column -->
            <div class="column">
                <div class="detail-group">
                    <span class="detail-label">Payment Date</span>
                    <div class="detail-value">{{ $payment->paid_at ? \Carbon\Carbon::parse($payment->paid_at)->format('d F Y, h:i A') : 'N/A' }}</div>
                </div>
                
                <div class="detail-group">
                    <span class="detail-label">Payment Status</span>
                    <div class="detail-value">
                        <span class="status-badge status-{{ $payment->status === 'verified' ? 'verified' : 'pending' }}">
                            {{ ucfirst($payment->status) }}
                        </span>
                    </div>
                </div>
                
                
                <div class="detail-group">
                    <span class="detail-label">Course Fee</span>
                    <div class="detail-value">{{ number_format($payment->application->course_fee, 2) }} BDT</div>
                </div>
                

        </div>

        @if($payment->notes)
        <div class="notes-section">
            <span class="notes-label">Additional Notes</span>
            <div>{{ $payment->notes }}</div>
        </div>
        @endif

        <div class="footer">
            <p>This is an official payment receipt from Chittagong Computer Technology Institute</p>
            <p>For any inquiries, please contact our administration office</p>
            <p>This is a computer-generated receipt • Valid without signature</p>
        </div>
        
        <div class="watermark">PAID</div>
    </div>
</body>
</html>