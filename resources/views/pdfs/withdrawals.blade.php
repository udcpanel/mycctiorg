<!DOCTYPE html>
<html>
<head>
    <title>Withdrawal Requests Report</title>
    <style>
        body {
            font-family: sans-serif;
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
        .status-approved { color: green; }
        .status-rejected { color: red; }
        .status-pending { color: orange; }
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        .header h1 {
            font-size: 20px;
            margin-bottom: 5px;
        }
        .header p {
            font-size: 12px;
            color: #555;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Withdrawal Requests Report</h1>
        <p>Chittagong Computer Technology Institute <br> Collegebazar, Sikalbaha, Karnaphuli <br/> Chattogram.</p>
        <p>Generated on {{ date('Y-m-d H:i:s') }}</p>
        @if(!empty($filters))
            <p>Filters Applied:</p>
            <ul>
                @if(isset($filters['status']) && $filters['status'])
                    <li>Status: {{ ucfirst($filters['status']) }}</li>
                @endif
                @if(isset($filters['search']) && $filters['search'])
                    <li>Search: {{ $filters['search'] }}</li>
                @endif
                @if(isset($filters['start_date']) && $filters['start_date'])
                    <li>Start Date: {{ $filters['start_date'] }}</li>
                @endif
                @if(isset($filters['end_date']) && $filters['end_date'])
                    <li>End Date: {{ $filters['end_date'] }}</li>
                @endif
            </ul>
        @endif
    </div>

    <table>
        <thead>
            <tr>
                <th>SL</th>
                <th>Withdrawal ID</th>
                <th>User</th>
                <th>Student ID</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Mobile</th>
                <th>Status</th>
                <th>Requested At</th>
                <th>Approved By</th>
                <th>Approved At</th>
            </tr>
        </thead>
        <tbody>
            @foreach($withdrawals as $index => $withdrawal)
            <tr>
                <td>{{ $index + 1 }}</td>
                <td>{{ $withdrawal->withdrawal_id ?? 'N/A' }}</td>
                <td>{{ $withdrawal->user->name ?? 'N/A' }}</td>
                <td>{{ $withdrawal->user->student_id ?? 'N/A' }}</td>
                <td>${{ number_format($withdrawal->amount, 2) }}</td>
                <td>{{ $withdrawal->method ?? 'N/A' }}</td>
                <td>{{ $withdrawal->mobile_number ?? 'N/A' }}</td>
                <td class="status-{{ $withdrawal->status }}">{{ ucfirst($withdrawal->status) }}</td>
                <td>{{ \Carbon\Carbon::parse($withdrawal->request_date)->format('Y-m-d H:i:s') }}</td>
                <td>{{ $withdrawal->approvedBy->name ?? 'N/A' }}</td>
                <td>{{ $withdrawal->approved_date ? \Carbon\Carbon::parse($withdrawal->approved_date)->format('Y-m-d H:i:s') : 'N/A' }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
