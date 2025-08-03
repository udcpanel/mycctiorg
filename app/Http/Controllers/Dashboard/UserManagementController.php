<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserManagementController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->input('search');

        $users = User::when($search, function ($query, $search) {
            $query->where('name', 'like', '%' . $search . '%')
                  ->orWhere('email', 'like', '%' . $search . '%')
                  ->orWhere('student_id', 'like', '%' . $search . '%')
                  ->orWhere('mobile_number', 'like', '%' . $search . '%')
                  ->orWhere('role', 'like', '%' . $search . '%');
        })->paginate(10);

        return Inertia::render('Dashboard/UserManagement/Index', [
            'users' => $users,
            'search' => $search,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'student_id' => 'nullable|string|max:255|unique:users',
            'mobile_number' => 'nullable|string|max:255',
            'role' => 'required|string|in:admin,student,teacher',
            'password' => 'required|string|min:8|confirmed',
        ]);

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'student_id' => $request->student_id,
            'mobile_number' => $request->mobile_number,
            'role' => $request->role,
            'password' => $request->password,
        ]);

        return redirect()->back()->with('success', 'User created successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        $user->delete();
        return redirect()->back()->with('success', 'User deleted successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'student_id' => 'nullable|string|max:255|unique:users,student_id,' . $user->id,
            'role' => 'required|string|in:admin,student,teacher',
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        $user->update($request->except(['password', 'password_confirmation']));
        $user->mobile_number = $request->mobile_number;
        $user->save();

        if ($request->filled('password')) {
            $user->forceFill([
                'password' => bcrypt($request->password),
            ])->save();
        }

        return redirect()->back()->with('success', 'User updated successfully.');
    }
}