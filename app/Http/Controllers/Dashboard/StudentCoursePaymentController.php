<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Application;
use App\Models\Payment;

class StudentCoursePaymentController extends Controller
{
    public function index(Request $request)
    {
        $query = Application::query();

        // Eager load the latest payment for each application
        $query->with(['latestPayment']);

        if ($request->has('search')) {
            $searchTerm = $request->search;
            $query->where(function ($q) use ($searchTerm) {
                $q->where('name', 'like', "%{$searchTerm}%")
                  ->orWhere('application_number', 'like', "%{$searchTerm}%")
                  ->orWhere('course_title', 'like', "%{$searchTerm}%");
            });
        }

        if ($request->has('status') && $request->status) {
            $status = $request->status;
            $query->whereHas('latestPayment', function ($q) use ($status) {
                $q->where('status', $status);
            });
        }

        $applications = $query->paginate(10)->through(function ($application) {
            $payment = $application->latestPayment;
            return [
                'id' => $application->id,
                'application_number' => $application->application_number,
                'name' => $application->name,
                'course_title' => $application->course_title,
                'course_fee' => $application->course_fee,
                'payment_status' => $payment ? $payment->status : 'unpaid',
                'transaction_id' => $payment ? $payment->transaction_id : null,
                'amount' => $payment ? $payment->amount : null,
                'method' => $payment ? $payment->method : null,
                'paid_at' => $payment ? $payment->paid_at : null,
                'mobile' => $payment ? $payment->mobile : null,
                'verified_at' => $payment ? $payment->verified_at : null,
                'notes' => $payment ? $payment->notes : null,
            ];
        });

        return Inertia::render('Dashboard/StudentCoursePayment/Index', [
            'applications' => $applications,
            'search' => $request->search,
            'status' => $request->status,
        ]);
    }

    public function exportPdf(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');

        $payments = Payment::query()
            ->with('application')
            ->when($search, function ($query, $search) {
                $query->whereHas('application', function ($q) use ($search) {
                    $q->where('application_number', 'like', '%' . $search . '%')
                      ->orWhere('name', 'like', '%' . $search . '%')
                      ->orWhere('course_title', 'like', '%' . $search . '%');
                });
            })
            ->when($status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->get(); // Get all filtered data, not paginated

        $filterDetails = [
            'search' => $search ?: 'N/A',
            'status' => $status ? ucfirst($status) : 'All',
        ];

        $pdf = app('dompdf.wrapper');
        $pdf->loadView('pdf.student_course_payments', compact('payments', 'filterDetails'));
        $pdf->setPaper('A4', 'landscape');

        return response($pdf->output(), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="student_course_payments_' . now()->format('Ymd_His') . '.pdf"',
        ]);
    }

    public function exportSinglePdf($application_id)
    {
        $payment = Payment::with('application')->where('application_id', $application_id)->firstOrFail();

        $pdf = app('dompdf.wrapper');
        $pdf->loadView('pdf.student_course_payment_receipt', compact('payment'));
        $pdf->setPaper('A4', 'portrait');

        return response($pdf->output(), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="payment_receipt_' . $payment->application->application_number . '.pdf"',
        ]);
    }
}
