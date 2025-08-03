<!DOCTYPE html>
<html>
<head>
    <title>New Contact Form Submission</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f9f9f9;
        }
        .email-container {
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 30px;
        }
        .header {
            text-align: center;
            padding-bottom: 20px;
            border-bottom: 1px solid #eee;
            margin-bottom: 25px;
        }
        h2 {
            color: #2c3e50;
            margin-top: 0;
        }
        .logo {
            color: #3498db;
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .detail-row {
            margin-bottom: 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid #f0f0f0;
        }
        .detail-row:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
        }
        .label {
            font-weight: bold;
            color: #7f8c8d;
            display: block;
            margin-bottom: 5px;
        }
        .value {
            color: #2c3e50;
            font-size: 16px;
        }
        .message-content {
            background-color: #f8f9fa;
            padding: 15px;
            border-radius: 5px;
            margin-top: 10px;
            white-space: pre-line;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            color: #95a5a6;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <div class="logo">Chittagong Computer Technology Institute</div>
            <h2>New Contact Form Submission</h2>
        </div>
        
        <div class="detail-row">
            <span class="label">Name</span>
            <span class="value">{{ $formData['name'] }}</span>
        </div>
        
        <div class="detail-row">
            <span class="label">Email</span>
            <span class="value">{{ $formData['email'] }}</span>
        </div>
        
        <div class="detail-row">
            <span class="label">Subject</span>
            <span class="value">{{ $formData['subject'] }}</span>
        </div>
        
        <div class="detail-row">
            <span class="label">Message</span>
            <div class="message-content">{{ $formData['message'] }}</div>
        </div>
        
        <div class="footer">
            <p>This email was generated automatically from your website's contact form.</p>
            <p>&copy; {{ date('Y') }} Chittagong Computer Technology Institute. All rights reserved.</p>
        </div>
    </div>
</body>
</html>