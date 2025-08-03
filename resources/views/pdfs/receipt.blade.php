<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Withdrawal Receipt</title>
    <style>
        * { box-sizing: border-box; }
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 11px;
            color: #333;
            margin: 0;
            padding: 20px;
            background: #f8f9fa;
        }
        .title-bar {
            text-align: center;
            margin-bottom: 20px;
        }
        .title-bar h1 {
            font-size: 20px;
            margin-bottom: 4px;
            color: #d63333;
        }
        .title-bar p {
            font-size: 12px;
            line-height: 1.4;
        }
        .timestamp {
            text-align: center;
            font-size: 10px;
            margin-bottom: 20px;
            color: #666;
        }
        .receipt-row {
            display: flex;
            justify-content: space-between;
            gap: 10px;
        }
        .receipt-card {
            width: 95%;
            background: #ffffff;
            border: 1px solid #ddd;
            border-radius: 6px;
            padding: 15px;
            box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }
        .copy-label {
            font-size: 12px;
            font-weight: bold;
            color: #d63333;
            text-align: right;
            margin-bottom: 10px;
        }
        .section-title {
            font-size: 13px;
            font-weight: bold;
            border-bottom: 1px solid #ccc;
            margin-bottom: 10px;
            padding-bottom: 2px;
            color: #333;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 10.5px;
            margin-bottom: 10px;
        }
        td {
            padding: 4px;
            vertical-align: top;
        }
.signatures {
    width: 100%;
    margin-top: 25px;
    font-size: 11px;
}

.sign-box {
    display: inline-block;
    width: 48%;
    text-align: center;
    vertical-align: top;
}

.sign-line {
    border-top: 1px dashed #000;
    margin: 25px auto 5px auto;
    width: 70%;
}
        .footer {
            text-align: center;
            font-size: 10px;
            color: #999;
            margin-top: 40px;
            border-top: 1px solid #ddd;
            padding-top: 5px;
        }
    </style>
</head>
<body>

    <div class="title-bar">
        <h1>Withdrawal Receipt</h1>
        <p>
            Chittagong Computer Technology Institute<br>
            Collegebazar, Sikalbaha, Karnaphuli, Chattogram
        </p>
    </div>

    <div class="timestamp">
        Generated on: {{ \Carbon\Carbon::now()->format('d/m/Y H:i') }}
    </div>

    <div class="receipt-row">

        {{-- Office Copy --}}
        <div class="receipt-card">
            <div class="copy-label">Office Copy</div>

            <div class="section-title">Withdrawal Details</div>
            <table>
                <tr>
                    <td style="width: 22%;"><strong>Withdrawal ID:</strong></td>
                    <td style="width: 28%;">{{ $withdrawal->withdrawal_id ?? 'N/A' }}</td>
                    <td style="width: 22%;"><strong>Amount:</strong></td>
                    <td style="width: 28%;">BDT: {{ number_format($withdrawal->amount, 2) }}</td>
                </tr>
                <tr>
                    <td><strong>Method:</strong></td>
                    <td>{{ $withdrawal->method ?? 'N/A' }}</td>
                    <td><strong>Mobile No:</strong></td>
                    <td>{{ $withdrawal->mobile_number ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td><strong>Status:</strong></td>
                    <td>{{ ucfirst($withdrawal->status) }}</td>
                    <td><strong>Requested At:</strong></td>
                    <td>{{ \Carbon\Carbon::parse($withdrawal->request_date)->format('d/m/Y H:i') }}</td>
                </tr>
                <tr>
                    <td><strong>Approved At:</strong></td>
                    <td>{{ $withdrawal->approved_date ? \Carbon\Carbon::parse($withdrawal->approved_date)->format('d/m/Y H:i') : 'N/A' }}</td>
                    <td><strong>Approved By:</strong></td>
                    <td>{{ $withdrawal->approvedBy->name ?? 'N/A' }}</td>
                </tr>
            </table>

            <div class="section-title">Student Info</div>
            <table>
                <tr>
                    <td style="width: 22%;"><strong>Name:</strong></td>
                    <td style="width: 28%;">{{ $withdrawal->user->name ?? 'N/A' }}</td>
                    <td style="width: 22%;"><strong>Student ID:</strong></td>
                    <td style="width: 28%;">{{ $withdrawal->user->student_id ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td><strong>Email:</strong></td>
                    <td colspan="3">{{ $withdrawal->user->email ?? 'N/A' }}</td>
                </tr>
            </table>

            <div class="signatures">
                <div class="sign-box">
                    <div class="sign-line"></div>
                    <div>Authorized Signature</div>
                </div>
                <div class="sign-box">
                    <div class="sign-line"></div>
                    <div>Student Signature</div>
                </div>
            </div>
        </div>

 <br/>

        {{-- Student Copy --}}
        <div class="receipt-card">
            <div class="copy-label">Student Copy</div>

            <div class="section-title">Withdrawal Details</div>
            <table>
                <tr>
                    <td style="width: 22%;"><strong>Withdrawal ID:</strong></td>
                    <td style="width: 28%;">{{ $withdrawal->withdrawal_id ?? 'N/A' }}</td>
                    <td style="width: 22%;"><strong>Amount:</strong></td>
                    <td style="width: 28%;">BDT: {{ number_format($withdrawal->amount, 2) }}</td>
                </tr>
                <tr>
                    <td><strong>Method:</strong></td>
                    <td>{{ $withdrawal->method ?? 'N/A' }}</td>
                    <td><strong>Mobile No:</strong></td>
                    <td>{{ $withdrawal->mobile_number ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td><strong>Status:</strong></td>
                    <td>{{ ucfirst($withdrawal->status) }}</td>
                    <td><strong>Requested At:</strong></td>
                    <td>{{ \Carbon\Carbon::parse($withdrawal->request_date)->format('d/m/Y H:i') }}</td>
                </tr>
                <tr>
                    <td><strong>Approved At:</strong></td>
                    <td>{{ $withdrawal->approved_date ? \Carbon\Carbon::parse($withdrawal->approved_date)->format('d/m/Y H:i') : 'N/A' }}</td>
                    <td><strong>Approved By:</strong></td>
                    <td>{{ $withdrawal->approvedBy->name ?? 'N/A' }}</td>
                </tr>
            </table>


            <div class="section-title">Student Info</div>
            <table>
                <tr>
                    <td style="width: 22%;"><strong>Name:</strong></td>
                    <td style="width: 28%;">{{ $withdrawal->user->name ?? 'N/A' }}</td>
                    <td style="width: 22%;"><strong>Student ID:</strong></td>
                    <td style="width: 28%;">{{ $withdrawal->user->student_id ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td><strong>Email:</strong></td>
                    <td colspan="3">{{ $withdrawal->user->email ?? 'N/A' }}</td>
                </tr>
            </table>

            <div class="signatures">
                <div class="sign-box">
                    <div class="sign-line"></div>
                    <div>Authorized Signature</div>
                </div>
            </div>

        </div>

    </div>

    <div class="footer">
        This is a system-generated receipt. For queries, contact support@myccti.com.bd
    </div>

</body>
</html>
