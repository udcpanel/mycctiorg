<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;
use Barryvdh\DomPDF\Facade\Pdf;

class ApplicationsController extends Controller
{
    public function index(Request $request)
    {
        $query = Application::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('application_number', 'like', "%{$search}%")
                    ->orWhere('course_title', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('payment_status')) {
            $paymentStatus = $request->input('payment_status');
            $query->whereHas('payments', function ($q) use ($paymentStatus) {
                $q->where('status', $paymentStatus);
            });
        }

        if ($request->filled('course_id')) {
            $query->where('course_id', $request->input('course_id'));
        }

        if ($request->filled('batch')) {
            $query->where('batch', $request->input('batch'));
        }

        if ($request->filled('referred_by')) {
            $referredByStudentId = $request->input('referred_by');
            $referrerUser = User::where('student_id', $referredByStudentId)->first();
            if ($referrerUser) {
                $query->where('referred_by', $referrerUser->id);
            } else {
                // If no user found with the given student_id, return no applications
                $query->whereRaw('1 = 0');
            }
        }

        $perPage = $request->input('per_page', 10);

        $applications = $query->with(['referredByUser', 'approvedBy', 'payments'])
            ->orderBy('created_at', 'desc')
            ->paginate($perPage)
            ->withQueryString();

        $courses = \App\Models\CourseList::select('course_id', 'title')->get();
        $batches = \App\Models\Batch::select('batch_number', 'batch_name')->get();
        $users = User::select('id', 'name')->get();

        $applications->getCollection()->transform(function ($app) {
            $app->photo_url = $app->photo_path ? asset('storage/' . $app->photo_path) : null;
            return $app;
        });

        return Inertia::render('Dashboard/Applications/Index', [
            'applications' => $applications,
            'filters' => $request->all(),
            'courses' => $courses,
            'batches' => $batches,
            'users' => $users,
        ]);
    }

    public function show(Application $application)
    {
        $application->load('referredByUser');
        return Inertia::render('Dashboard/Applications/Show', [
            'application' => $application,
        ]);
    }

    public function updateStatus(Request $request, Application $application)
    {
        $request->validate(['status' => 'required|in:pending,under_review,waitlisted,approved,rejected']);

        if (in_array($application->status, ['approved', 'rejected'])) {
            return back()->with('error', 'This application has already been ' . $application->status . ' and cannot be updated.');
        }

        $application->status = $request->status;
        $application->save();

        return redirect()->back()->with('success', 'Application status updated.');
    }

    public function reject(Request $request, Application $application)
    {
        if (in_array($application->status, ['approved', 'rejected'])) {
            return back()->with('error', 'This application has already been ' . $application->status . '.');
        }

        $request->validate([
            'rejection_reason' => 'required|string|max:255',
        ]);

        $application->status = 'rejected';
        $application->rejection_reason = $request->rejection_reason;
        $application->save();

        return redirect()->back()->with('success', 'Application rejected with reason.');
    }

    public function approve(Application $application)
    {
        if (in_array($application->status, ['approved', 'rejected'])) {
            return back()->with('error', 'This application has already been ' . $application->status . '.');
        }

        $application->status = 'approved';
        $application->approved_by = auth()->id();
        $application->approved_at = now();
        $application->student_id = $this->generateUniqueStudentId($application);
        $application->save();

        // Update the associated user's student_id
        $user = User::where('application_id', $application->id)->first();
        if ($user) {
            $user->student_id = $application->student_id;
            $user->save();
        }

        // If there's a referrer, give them a commission
        if ($application->referred_by && is_null($application->commission_paid_at)) {
            $referrer = User::find($application->referred_by);
            if ($referrer) {
                $course = \App\Models\CourseList::where('course_id', $application->course_id)->first();
                $commissionAmount = $course ? ($course->course_fee * ($course->referral_commission / 100)) : 0.00;
                $referrer->commission_balance += $commissionAmount;
                $referrer->total_commission_earned += $commissionAmount;
                $referrer->save();

                $application->commission_paid_at = now();
                $application->save();
            }
        }

        return redirect()->back()->with('success', 'Application approved successfully.');
    }

    public function destroy(Application $application)
    {
        if ($application->commission_paid_at) {
            return redirect()->back()->with('error', 'Cannot delete application: commission has already been paid.');
        }

        $application->delete();
        return redirect()->back()->with('success', 'Application deleted successfully.');
    }

    public function export(Request $request, $format)
    {
        $query = Application::query();

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        $applications = $query->get();

        if ($format === 'excel') {
            return Excel::download(new \App\Exports\ApplicationsExport($applications), 'applications.xlsx');
        } elseif ($format === 'pdf') {
            $pdf = Pdf::loadView('exports.applications_pdf', ['applications' => $applications]);
            return $pdf->download('applications.pdf');
        } else {
            abort(404);
        }
    }

    public function downloadPdf(Application $application)
    {
        $application->load(['referredByUser', 'approvedBy', 'payments', 'course']);
        $pdf = Pdf::loadView('pdf.admission', ['application' => $application]);
        return $pdf->download('application-' . $application->application_number . '.pdf');
    }

public function bulkApprove(Request $request)
{
    $request->validate(['ids' => 'required|array']);

    $applications = Application::whereIn('id', $request->ids)
        ->whereNotIn('status', ['approved', 'rejected'])
        ->get();

    if ($applications->isEmpty()) {
        return back()->with('error', 'No applications were approved. They may have already been approved or rejected.');
    }

    foreach ($applications as $application) {
        $generatedStudentId = $this->generateUniqueStudentId($application);
        $application->update([
            'status' => 'approved',
            'approved_by' => auth()->id(),
            'approved_at' => now(),
            'student_id' => $generatedStudentId,
        ]);

        // Update the associated user's student_id
        $user = User::where('application_id', $application->id)->first();
        if ($user) {
            $user->student_id = $generatedStudentId;
            $user->save();
        }

        // If there's a referrer and commission hasn't been paid yet, give them a commission
        if ($application->referred_by && is_null($application->commission_paid_at)) {
            $referrer = User::find($application->referred_by);
            if ($referrer) {
                $course = \App\Models\CourseList::where('course_id', $application->course_id)->first();
                $commissionAmount = $course ? ($course->course_fee * ($course->referral_commission / 100)) : 0.00;
                $referrer->commission_balance += $commissionAmount;
                $referrer->total_commission_earned += $commissionAmount;
                $referrer->save();

                $application->commission_paid_at = now();
                $application->save();
            }
        }
    }

    return back()->with('success', 'Selected applications approved.');
}


public function bulkReject(Request $request)
{
    $request->validate([
        'ids' => 'required|array',
        'rejection_reason' => 'required|string|max:255',
    ]);

    $updatedCount = Application::whereIn('id', $request->ids)
        ->whereNotIn('status', ['approved', 'rejected'])
        ->update([
            'status' => 'rejected',
            'rejection_reason' => $request->rejection_reason,
        ]);

    if ($updatedCount === 0) {
        return back()->with('error', 'No applications were rejected. They may have already been approved or rejected.');
    }

    return back()->with('success', 'Selected applications rejected.');
}


public function bulkDelete(Request $request)
{
    $request->validate(['ids' => 'required|array']);

    $applicationsToDelete = Application::whereIn('id', $request->ids)->get();

    foreach ($applicationsToDelete as $application) {
        if ($application->commission_paid_at) {
            return back()->with('error', 'Cannot delete application ' . $application->application_number . ': commission has already been paid.');
        }
    }

    $deletedCount = Application::whereIn('id', $request->ids)->delete();

    if ($deletedCount === 0) {
        return back()->with('error', 'No applications were deleted.');
    }

    return back()->with('success', "{$deletedCount} application(s) deleted.");
}

    /**
     * Generate a unique student ID based on the batch number and a sequence.
     */
    private function generateUniqueStudentId(Application $application): string
    {
        $batchNumber = $application->batch; // Assuming `batch` stores the batch number

        // Find the last student ID for this batch to determine the next sequence number
        $lastStudent = Application::where('student_id', 'like', $batchNumber . '%')
            ->orderBy('student_id', 'desc')
            ->first();

        $sequence = $lastStudent ? (int) substr($lastStudent->student_id, -3) + 1 : 1;

        // Format the new student ID
        return $batchNumber . str_pad($sequence, 3, '0', STR_PAD_LEFT);
    }

}
