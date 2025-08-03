<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard/UserManagement/Index', [
            'users' => User::all(),
        ]);
    }

    public function destroy(User $user)
    {
        $user->delete();

        return redirect()->back();
    }
}