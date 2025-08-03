<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAdmissionRequest;
use App\Models\Web\Admission;
use App\Models\User;
use App\Models\CourseList;
use App\Models\Batch;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Payment;

class AdmissionsController extends Controller
{
    /** Show blank admission form */
    public function create(): Response
    {
        // Fetch all courses (id, title, course_id, course_fee)
        $courses = CourseList::select('id', 'title', 'course_id', 'course_fee')->get();

        // Get all ongoing batches
        $ongoingBatches = Batch::where('is_admission_ongoing', true)->get();

        // Get last 5 inactive batches
        $inactiveBatches = Batch::where('is_admission_ongoing', false)
            ->orderByDesc('id')
            ->take(5)
            ->get();

        // Merge and format batches
        $mergedBatches = $ongoingBatches->concat($inactiveBatches)
            ->sortByDesc('id')
            ->values()
            ->map(function ($batch) {
                return [
                    'batch_number' => $batch->batch_number,
                    'label' => trim("{$batch->batch_number} | {$batch->batch_name} | {$batch->batch_session}"),
                    'is_admission_ongoing' => $batch->is_admission_ongoing,
                ];
            });

        return Inertia::render('web/Admission', [
            'applicationNumber' => Admission::nextNumber(),
            'paymentAccounts' => config('academy.payment_accounts', []),
            'courses' => $courses,
            'batches' => $mergedBatches,
        ]);
    }

    /** Persist application from the Inertia form */
    public function store(StoreAdmissionRequest $request): RedirectResponse

    {
        
        $payload = $request->validated();


        // Fetch course info securely from DB
        $course = CourseList::where('course_id', $payload['course_id'])->first();

        if (!$course) {
            return back()->withErrors(['course_id' => 'Selected course not found.']);
        }

        $payload['course_title'] = $course->title;
        $payload['course_fee'] = $course->course_fee;
        $payload['referral_commission'] = $course->referral_commission;

        // Convert referral student_id → users.id
        if (!empty($payload['referred_by'])) {
            $user = User::where('student_id', $payload['referred_by'])->first();
            $payload['referred_by'] = $user?->id;
        }

        // Handle photo upload
        if ($request->hasFile('photo')) {
            $payload['photo_path'] = $request->file('photo')->store('applications/photos', 'public');
            unset($payload['photo']); // Remove the original 'photo' key
        }

        // Set default payment status
        $payload['payment_status'] = 'unpaid';

        // Create admission record
        $admission = Admission::create($payload);

        // Create a payment record for the application
        Payment::create([
            'application_number' => $admission->application_number,
            'application_id' => $admission->id,
            'amount' => $admission->course_fee, // Assuming course_fee is the initial amount
            'status' => 'unpaid',
        ]);

        return redirect()
            ->route('web.admissions.thankyou')
            ->with([
                'roll' => $admission->application_number,
                'pdfUrl' => route('web.admissions.pdf', $admission->id),
            ]);
    }

    /** Thank-you page */
    public function thankYou(): Response
    {
        return Inertia::render('web/AdmissionThankYou', [
            'roll' => session('roll'),
            'pdfUrl' => session('pdfUrl'),
        ]);
    }

    /** Generate & download PDF */
    public function downloadPdf(Admission $admission)
    {
        $pdf = Pdf::loadView('pdf.admission', compact('admission'))
            ->setPaper('A4', 'portrait');

        return $pdf->download('Application_' . $admission->application_number . '.pdf');
    }
}
