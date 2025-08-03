<!DOCTYPE html>
<html>
<head>
    <title>Applications List</title>
    <style>
        body { font-family: sans-serif; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 4px; }
        th { background: #f2f2f2; }
    </style>
</head>
<body>
    <h2>Applications List</h2>
    <table>
        <thead>
            <tr>
                <th>Application Number</th>
                <th>Name</th>
                <th>Course</th>
                <th>Batch</th>
                <th>Status</th>
                <th>Contact Number</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($applications as $app)
                <tr>
                    <td>{{ $app->application_number }}</td>
                    <td>{{ $app->name }}</td>
                    <td>{{ $app->course_title }}</td>
                    <td>{{ $app->batch }}</td>
                    <td>{{ $app->status }}</td>
                    <td>{{ $app->contact_number }}</td>
                    <td>{{ $app->email }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
