<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Application;
use App\Models\Payment;
use Illuminate\Http\RedirectResponse;

class PaymentController extends Controller
{
    /**
     * Store a newly created payment in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'application_number' => 'required|exists:applications,application_number',
            'transaction_id' => 'required|string|max:255',
            'amount' => 'required|numeric',
            'method' => 'required|string|max:255',
            'mobile' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
            'account_number' => 'nullable|string|max:255',
        ]);

        $application = Application::where('application_number', $validated['application_number'])->firstOrFail();

        Payment::updateOrCreate(
            ['application_id' => $application->id],
            [
                'application_number' => $application->application_number,
                'transaction_id' => $validated['transaction_id'],
                'amount' => $validated['amount'],
                'method' => $validated['method'],
                'mobile' => $validated['mobile'],
                'notes' => $validated['notes'],
                'account_number' => $validated['account_number'],
                'paid_at' => now(),
                'verified_at' => null,
                'status' => 'pending',
            ]
        );

        return redirect()->route('dashboard.student-course-payment.index')->with('success', 'Payment recorded successfully.');
    }

    /**
     * Verify a pending payment.
     */
    public function verify(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'application_id' => 'required|exists:payments,application_id',
        ]);

        $payment = Payment::where('application_id', $validated['application_id'])->firstOrFail();

        $payment->status = 'paid';
        $payment->verified_at = now();
        $payment->save();

        return redirect()->back()->with('success', 'Payment verified successfully.');
    }
}
