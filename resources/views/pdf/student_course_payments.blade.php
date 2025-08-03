<!DOCTYPE html>
<html>
<head>
    <title>Student Course Payments Report</title>
    <style>
        body {
            font-family: 'DejaVu Sans', sans-serif;
            font-size: 10px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #f2f2f2;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        .filter-details {
            margin-bottom: 20px;
            border: 1px solid #eee;
            padding: 10px;
            background-color: #f9f9f9;
        }
        .filter-details p {
            margin: 5px 0;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Chittagong Computer Technology Institute</h1>
        <h2>Student's Course Payments Report</h2>
        <p>Generated on: {{ date('d/m/Y H:i:s') }}</p>
    </div>

    <div class="filter-details">
        <h2>Applied Filters:</h2>
        <p><strong>Search Term:</strong> {{ $filterDetails['search'] }}</p>
        <p><strong>Payment Status:</strong> {{ $filterDetails['status'] }}</p>
    </div>

    <table>
        <thead>
            <tr>
                <th>SL</th>
                <th>Application No.</th>
                <th>Student Name</th>
                <th>Course Title</th>
                <th>Course Fee</th>
                <th>Payment Status</th>
                <th>Transaction ID</th>
                <th>Amount Paid</th>
                <th>Method</th>
                <th>Paid At</th>
                <th>Verified At</th>
            </tr>
        </thead>
        <tbody>
            @foreach($payments as $index => $payment)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $payment->application->application_number }}</td>
                    <td>{{ $payment->application->name }}</td>
                    <td>{{ $payment->application->course_title }}</td>
                    <td>{{ $payment->application->course_fee }}</td>
                    <td>{{ ucfirst($payment->status) }}</td>
                    <td>{{ $payment->transaction_id ?? 'N/A' }}</td>
                    <td>{{ $payment->amount ?? 'N/A' }}</td>
                    <td>{{ $payment->method ?? 'N/A' }}</td>
                    <td>{{ $payment->paid_at ? \Carbon\Carbon::parse($payment->paid_at)->format('d/m/Y H:i:s') : 'N/A' }}</td>
                    <td>{{ $payment->verified_at ? \Carbon\Carbon::parse($payment->verified_at)->format('d/m/Y H:i:s') : 'N/A' }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
