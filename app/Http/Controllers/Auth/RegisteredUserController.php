<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Application;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Show the registration page.
     */
    public function create(): Response
    {
        return Inertia::render('auth/register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $rules = [
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'role' => ['required', 'string', 'in:teacher,student'],
            'captcha_answer' => 'required|string',
        ];

        if ($request->role === 'student') {
            $rules['student_id'] = ['required', 'string'];
            $rules['name'] = 'nullable|string|max:255'; // Name is populated from application for students
        } else {
            $rules['name'] = 'required|string|max:255';
            $rules['email'] = 'required|string|lowercase|email|max:255|unique:'.User::class;
        }

        $request->validate($rules);

        // Captcha verification
        $captchaQuestion = $request->input('captcha_question');
        $captchaAnswer = $request->input('captcha_answer');

        // Simple math captcha logic (re-evaluate on server side)
        $parts = explode(' ', $captchaQuestion);
        $num1 = (int) $parts[0];
        $operator = $parts[1];
        $num2 = (int) $parts[2];

        $correctAnswer = 0;
        if ($operator === '+') {
            $correctAnswer = $num1 + $num2;
        } elseif ($operator === '-') {
            $correctAnswer = $num1 - $num2;
        }

        if ((string) $correctAnswer !== $captchaAnswer) {
            throw ValidationException::withMessages([
                'captcha_answer' => 'Incorrect captcha answer.',
            ]);
        }

        $userData = [
            'name' => $request->name,
            'password' => Hash::make($request->password),
            'role' => $request->role,
        ];

        if ($request->role === 'student') {
            $application = Application::where('student_id', $request->student_id)
                                    ->where('status', 'approved')
                                    ->first();

            if (! $application) {
                throw ValidationException::withMessages([
                    'student_id' => 'Student ID is invalid.',
                ]);
            }

            // Check if a user with this student_id already exists
            if (User::where('student_id', $request->student_id)->exists()) {
                throw ValidationException::withMessages([
                    'student_id' => 'This Student ID is already registered.',
                ]);
            }

            // Check if a user with this email already exists
            if (User::where('email', $application->email)->exists()) {
                throw ValidationException::withMessages([
                    'student_id' => 'A user with this email is already registered.',
                ]);
            }

            $userData['student_id'] = $request->student_id;
            $userData['email'] = $application->email; // Assuming email in applications table
            $userData['mobile_number'] = $application->contact_number; // Assuming contact_number in applications table is mobile_number
            $userData['name'] = $application->name; // Auto-populate name from application

            // Update the user's application_id to link to the application
            $userData['application_id'] = $application->id;
        } else {
            $userData['email'] = $request->email;
        }

        $user = User::create($userData);

        event(new Registered($user));

        Auth::login($user);

        return redirect()->intended(route('dashboard', absolute: false));
    }

    public function getStudentName(Request $request, $student_id)
    {
        $application = Application::where('student_id', $student_id)->first();

        if (! $application) {
            return response()->json(['name' => ''], 404);
        }

        return response()->json(['name' => $application->name]);
    }
}