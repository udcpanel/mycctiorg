<!DOCTYPE html>
<html>
<head>
    <title>Student Exam Results</title>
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
        .header {
            text-align: center;
            margin-bottom: 20px;
        }
        .header h1 {
            margin: 0;
            font-size: 18px;
        }
        .header p {
            margin: 0;
            font-size: 12px;
        }
        .status-passed {
            color: green;
            font-weight: bold;
        }
        .status-failed {
            color: red;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Student Exam Results</h1>
        <p>Generated on {{ date('Y-m-d H:i:s') }}</p>
    </div>

    <div class="filters">
        @if($request->filled('search'))
            <p><strong>Search:</strong> {{ $request->input('search') }}</p>
        @endif
        @if($request->filled('exam_title') && $request->input('exam_title') !== 'all')
            @php
                $quiz = App\Models\Quiz::find($request->input('exam_title'));
            @endphp
            @if($quiz)
                <p><strong>Exam Title:</strong> {{ $quiz->title }}</p>
            @endif
        @endif
        @if($request->filled('status_filter') && $request->input('status_filter') !== 'all')
            <p><strong>Status:</strong> {{ ucfirst($request->input('status_filter')) }}</p>
        @endif
        @if($request->filled('student_id_start'))
            <p><strong>Student ID (Start):</strong> {{ $request->input('student_id_start') }}</p>
        @endif
        @if($request->filled('student_id_end'))
            <p><strong>Student ID (End):</strong> {{ $request->input('student_id_end') }}</p>
        @endif
        @if(!$request->filled('search') && (!$request->filled('exam_title') || $request->input('exam_title') === 'all') && (!$request->filled('status_filter') || $request->input('status_filter') === 'all') && !$request->filled('student_id_start') && !$request->filled('student_id_end'))
            <p><strong>Filters:</strong> None applied</p>
        @endif
    </div>

    <table>
        <thead>
            <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Student ID</th>
                <th>Exam Title</th>
                <th>Score (%)</th>
                <th>Status</th>
                <th>Attempt Date</th>
            </tr>
        </thead>
        <tbody>
            @forelse($quizAttempts as $attempt)
            <tr>
                <td>{{ $loop->iteration }}</td>
                <td>{{ $attempt->user->name ?? 'N/A' }}</td>
                <td>{{ $attempt->user->student_id ?? 'N/A' }}</td>
                <td>{{ $attempt->quiz->title ?? 'N/A' }}</td>
                <td>{{ $attempt->score !== null ? $attempt->score . '%' : 'N/A' }}</td>
                <td>
                    @if($attempt->completed_at)
                        @if($attempt->score !== null && $attempt->quiz && $attempt->score >= $attempt->quiz->passing_score)
                            <span class="status-passed">Passed</span>
                        @else
                            <span class="status-failed">Failed</span>
                        @endif
                    @else
                        In Progress
                    @endif
                </td>
                <td>{{ $attempt->completed_at ? date('M d, Y h:i A', strtotime($attempt->completed_at)) : 'N/A' }}</td>
            </tr>
            @empty
            <tr>
                <td colspan="7">No exam results found for the given filters.</td>
            </tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
