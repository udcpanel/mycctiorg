<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    /**
     * Display the user's profile form.
     */
    public function edit(Request $request): Response
    {
        return Inertia::render('settings/profile', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $request->user()->fill($request->validated());

        if ($request->user()->isDirty('email')) {
            $request->user()->email_verified_at = null;
        }

        $request->user()->save();

        return Redirect::route('profile.edit');
    }

    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'string', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }

    public function updateStudentProfile(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (!$user->student_id) {
            return Redirect::back()->withErrors(['message' => 'You are not a student.']);
        }

        $validated = $request->validate([
            'photo' => ['nullable', 'image', 'max:5000'], // Max 5MB
            'contact_number' => ['nullable', 'string', 'max:255'],
            'present_address' => ['nullable', 'string', 'max:255'],
            'permanent_address' => ['nullable', 'string', 'max:255'],
            'educational_qualification' => ['nullable', 'string', 'max:255'],
            'occupation' => ['nullable', 'string', 'max:255'],
            'religion' => ['nullable', 'string', 'max:255'],
            'nid_type' => ['nullable', 'string', 'max:255'],
            'nid_or_birth_or_passport' => ['nullable', 'string', 'max:255'],
        ]);

        $application = $user->application;

        if ($request->hasFile('photo')) {
            if ($application->photo_path) {
                Storage::disk('public')->delete($application->photo_path);
            }
            $path = $request->file('photo')->store('photos', 'public');
            $application->photo_path = $path;
        }

        $application->fill($validated);
        $application->save();

        return Redirect::route('profile.edit')->with('status', 'student-profile-updated');
    }
}
