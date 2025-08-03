<head>
  <meta charset="UTF-8">
  <title>Application #{{ $application->application_number }}</title>
  <style>
      @page { margin: 40px; }
      body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          font-size: 12px;
          line-height: 1.5;
          color: #333;
          margin: 0;
          padding: 0;
          background-color: #fff;
      }
      .container {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
      }
      .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 2px solid #E73327;
          padding-bottom: 20px;
      }
      .institute-name {
          font-size: 22px;
          font-weight: 700;
          color: #E73327;
          margin-bottom: 5px;
          letter-spacing: 0.5px;
      }
      .document-title {
          font-size: 28px;
          font-weight: 600;
          color: #222;
          margin: 10px 0;
          text-transform: uppercase;
      }
      .photo-container {
          text-align: center;
          margin: 20px 0;
      }
      .photo {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          object-fit: cover;
          border: 5px solid #E73327;
          box-shadow: 0 5px 15px rgba(231, 51, 39, 0.2);
      }
      .admission-roll {
          font-size: 16px;
          font-weight: 600;
          color: #E73327;
          margin: 15px 0;
          padding: 8px 0;
          border-top: 1px dashed #E73327;
          border-bottom: 1px dashed #E73327;
      }
      table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 30px;
          background-color: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          border-radius: 8px;
          overflow: hidden;
      }
      th, td {
          padding: 12px 15px;
          text-align: left;
          border-bottom: 1px solid #f0f0f0;
      }
      th {
          background-color: #E73327;
          color: #fff;
          font-weight: 600;
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.5px;
      }
      tr:nth-child(even) {
          background-color: #f9f9f9;
      }
      tr:hover {
          background-color: #f5f5f5;
      }
      .section-header {
          background-color: #f8f8f8;
          color: #E73327;
          font-weight: 700;
          padding: 12px 15px;
          margin: 30px 0 15px 0;
          border-left: 4px solid #E73327;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
      }
      .highlight {
          color: #E73327;
          font-weight: 600;
      }
      .footer {
          margin-top: 50px;
          padding-top: 20px;
          border-top: 1px solid #eee;
      }
.signature-container {
    display: flex;
    justify-content: space-between;
    margin-top: 50px;
    width: 100%;
}
.signature-box {
    display: inline-block;
    width: 46%; /* Adjust this percentage as needed */
    text-align: center;
    vertical-align: top; /* Aligns boxes at the top */
}
      .signature-line {
          border-bottom: 1px solid #333;
          width: 70%;
          height: 40px;
          margin: 0 auto;
          position: relative;
      }
      .signature-label {
          margin-top: 5px;
          font-size: 11px;
          color: #666;
      }
      .generated-info {
          text-align: center;
          margin-top: 30px;
          font-size: 10px;
          color: #999;
      }
      .status-badge {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
      }
      .status-approved {
          background-color: #d4edda;
          color: #155724;
      }
      .status-pending {
          background-color: #fff3cd;
          color: #856404;
      }
      .status-rejected {
          background-color: #f8d7da;
          color: #721c24;
      }
      .payment-method {
          font-weight: 600;
          color: #E73327;
      }
  </style>
</head>
<body>
  <div class="container">
      <div class="header">
          <div class="institute-name">Chittagong Computer Technology Institute</div>
          <div class="document-title">Admission Application</div>
      </div>

      <div class="photo-container">
          <img src="{{ $application->photo_base64 }}" alt="Applicant Photo" class="photo">
      </div>

      <div class="admission-roll">
          Admission Roll: <span class="highlight">{{ $application->application_number }}</span>
      </div>

      <div class="section-header">Personal Information</div>
      <table>
          <tbody>
              <tr>
                  <td width="25%"><strong>Full Name</strong></td>
                  <td width="25%">{{ $application->name }}</td>
                  <td width="25%"><strong>Father's Name</strong></td>
                  <td width="25%">{{ $application->father_name }}</td>
              </tr>
              <tr>
                  <td><strong>Mother's Name</strong></td>
                  <td>{{ $application->mother_name }}</td>
                  <td><strong>Date of Birth</strong></td>
                  <td>{{ $application->date_of_birth }}</td>
              </tr>
              <tr>
                  <td><strong>Age</strong></td>
                  <td>{{ $application->age }}</td>
                  <td><strong>Gender</strong></td>
                  <td>{{ ucfirst($application->gender) }}</td>
              </tr>
              <tr>
                  <td><strong>Nationality</strong></td>
                  <td>{{ $application->nationality }}</td>
                  <td><strong>Religion</strong></td>
                  <td>{{ $application->religion }}</td>
              </tr>
              <tr>
                  <td><strong>NID/Birth/Passport</strong></td>
                  <td>{{ $application->nid_or_birth_or_passport }} ({{ $application->nid_type }})</td>
                  <td><strong>Education</strong></td>
                  <td>{{ $application->educational_qualification }}</td>
              </tr>
              <tr>
                  <td><strong>Occupation</strong></td>
                  <td>{{ $application->occupation }}</td>
                  <td></td>
                  <td></td>
              </tr>
          </tbody>
      </table>

      <div class="section-header">Contact Information</div>
      <table>
          <tbody>
              <tr>
                  <td width="25%"><strong>Contact Number</strong></td>
                  <td width="75%">{{ $application->contact_number }}</td>
              </tr>
              <tr>
                  <td><strong>Email Address</strong></td>
                  <td>{{ $application->email }}</td>
              </tr>
              <tr>
                  <td><strong>Present Address</strong></td>
                  <td>{{ $application->present_address }}</td>
              </tr>
              <tr>
                  <td><strong>Permanent Address</strong></td>
                  <td>{{ $application->permanent_address }}</td>
              </tr>
          </tbody>
      </table>

      <div class="section-header">Course Details</div>
      <table>
          <tbody>
              <tr>
                  <td width="25%"><strong>Course Name</strong></td>
                  <td width="75%">{{ $application->course->title }} ({{ $application->course_id }})</td>
              </tr>
              <tr>
                  <td><strong>Batch</strong></td>
                  <td>{{ $application->batch }}</td>
              </tr>
              <tr>
                  <td><strong>Preferred Time</strong></td>
                  <td>{{ $application->preferred_batch_time }}</td>
              </tr>
              <tr>
                  <td><strong>Course Fee</strong></td>
                  <td>{{ $application->course_fee }} BDT</td>
              </tr>
          </tbody>
      </table>

      <div class="section-header">Application Status</div>
      <table>
          <tbody>
              <tr>
                  <td width="25%"><strong>Status</strong></td>
                  <td width="75%">
                      <span class="status-badge status-{{ $application->status }}">
                          {{ ucfirst(str_replace('_', ' ', $application->status)) }}
                      </span>
                  </td>
              </tr>
              @if($application->approvedBy)
              <tr>
                  <td><strong>Approved By</strong></td>
                  <td>{{ $application->approvedBy->name }}</td>
              </tr>
              <tr>
                  <td><strong>Approved At</strong></td>
                  <td>{{ \Carbon\Carbon::parse($application->approved_at)->format('d M Y, h:i A') }}</td>
              </tr>
              @endif
              @if($application->rejection_reason)
              <tr>
                  <td><strong>Rejection Reason</strong></td>
                  <td>{{ $application->rejection_reason }}</td>
              </tr>
              @endif
              @if($application->referredByUser)
              <tr>
                  <td><strong>Referred By</strong></td>
                  <td>{{ $application->referredByUser->name }} ({{ $application->referredByUser->student_id }})</td>
              </tr>
              @endif
          </tbody>
      </table>

      @if($application->payments->count() > 0)
      <div class="section-header">Payment Information</div>
      <table>
          <thead>
              <tr>
                  <th width="15%">Status</th>
                  <th width="15%">Amount</th>
                  <th width="20%">Transaction ID</th>
                  <th width="15%">Method</th>
                  <th width="15%">Mobile</th>
                  <th width="20%">Paid At</th>
              </tr>
          </thead>
          <tbody>
              @foreach($application->payments as $payment)
              <tr>
                  <td>
                      <span class="status-badge status-{{ $payment->status }}">
                          {{ ucfirst($payment->status) }}
                      </span>
                  </td>
                  <td>{{ $payment->amount }} BDT</td>
                  <td>{{ $payment->transaction_id }}</td>
                  <td><span class="payment-method">{{ $payment->method }}</span></td>
                  <td>{{ $payment->mobile }}</td>
                  <td>{{ \Carbon\Carbon::parse($payment->paid_at)->format('d M Y, h:i A') }}</td>
              </tr>
              @endforeach
          </tbody>
      </table>
      @else
      <div class="section-header">Payment Information</div>
      <p style="text-align: center; color: #999; padding: 15px; background: #f9f9f9; border-radius: 4px;">
          No payment information available
      </p>
      @endif

      <div class="footer">
          <div class="signature-container">
              <div class="signature-box">
                  <div class="signature-line"></div>
                  <div class="signature-label">Student Signature</div>
              </div>
              <div class="signature-box">
                  <div class="signature-line"></div>
                  <div class="signature-label">Authorized Signature</div>
              </div>
          </div>
          <div class="generated-info">
              Document generated on {{ \Carbon\Carbon::now()->format('d M Y, h:i A') }}
          </div>
      </div>
  </div>
</body>
</html>