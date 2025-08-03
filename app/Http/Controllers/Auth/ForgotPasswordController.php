<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Log;

class ForgotPasswordController extends Controller
{
    public function createAdmissionRollForm(): Response
    {
        return Inertia::render('auth/ForgotAdmissionRoll', [
            'status' => session('status'),
        ]);
    }

    public function findAdmissionRoll(Request $request)
    {
        $request->validate([
            'mobile_number' => 'required|string|digits:11',
            'date_of_birth' => 'required|date',
        ]);

        Log::info('Mobile Number from request: ' . $request->mobile_number);
        Log::info('Date of Birth from request: ' . $request->date_of_birth);

        $application = Application::where('contact_number', $request->mobile_number)
                                ->where('date_of_birth', $request->date_of_birth)
                                ->first();

        if ($application) {
            Log::info('Date of Birth from database: ' . $application->date_of_birth);
        }

        if (! $application) {
            throw ValidationException::withMessages([
                'mobile_number' => 'No matching record found.',
            ]);
        }

        $message = 'Your Application Number is: ' . $application->application_number;

        if ($application->student_id) {
            $message .= '<br> Your Student Id is: ' . $application->student_id;
        }

        return redirect()->route('forgot.admission.roll')->with('status', $message);
    }
}
