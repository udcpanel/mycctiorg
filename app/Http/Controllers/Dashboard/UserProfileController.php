<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Application;
use App\Models\Withdrawal;

class UserProfileController extends Controller
{
    public function show(Request $request)
    {
        $user = $request->user();
        $user->refresh();

        $referredApplicationsQuery = Application::where('referred_by', $user->id)
            ->with(['course', 'referredByUser']);

        if ($request->filled('app_status')) {
            $referredApplicationsQuery->where('status', $request->input('app_status'));
        }

        if ($request->filled('app_search')) {
            $search = $request->input('app_search');
            $referredApplicationsQuery->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('application_number', 'like', "%{$search}%")
                    ->orWhere('course_title', 'like', "%{$search}%");
            });
        }

        if ($request->filled('app_start_date')) {
            $referredApplicationsQuery->whereDate('created_at', '>=', $request->input('app_start_date'));
        }

        if ($request->filled('app_end_date')) {
            $referredApplicationsQuery->whereDate('created_at', '<=', $request->input('app_end_date'));
        }

        $referredApplications = $referredApplicationsQuery->orderBy('created_at', 'desc')
            ->paginate(4)
            ->withQueryString();

        $referredApplications->getCollection()->transform(function ($app) {
            $app->commission_amount = ($app->commission_paid_at && $app->course) ? ($app->course->course_fee * ($app->course->referral_commission / 100)) : 0.00;
            return $app;
        });

        

        $totalReferredApplications = Application::where('referred_by', $user->id)->count();
        $approvedReferredApplications = Application::where('referred_by', $user->id)
            ->where('status', 'approved')
            ->count();

        $withdrawalsQuery = Withdrawal::where('user_id', $user->id);

        if ($request->filled('withdrawal_status')) {
            $withdrawalsQuery->where('status', $request->input('withdrawal_status'));
        }

        if ($request->filled('withdrawal_search')) {
            $search = $request->input('withdrawal_search');
            $withdrawalsQuery->where(function ($q) use ($search) {
                $q->where('method', 'like', "%{$search}%")
                    ->orWhere('mobile_number', 'like', "%{$search}%")
                    ->orWhere('withdrawal_id', 'like', "%{$search}%");
            });
        }

        if ($request->filled('withdrawal_start_date')) {
            $withdrawalsQuery->whereDate('request_date', '>=', $request->input('withdrawal_start_date'));
        }

        if ($request->filled('withdrawal_end_date')) {
            $withdrawalsQuery->whereDate('request_date', '<=', $request->input('withdrawal_end_date'));
        }

        $withdrawals = $withdrawalsQuery->orderBy('request_date', 'desc')
            ->paginate(4)
            ->withQueryString();

        return Inertia::render('Dashboard/UserProfile/Show', [
            'user' => $user->only('id', 'name', 'email', 'commission_balance', 'total_commission_earned'),
            'referredApplications' => $referredApplications,
            'totalReferredApplications' => $totalReferredApplications,
            'approvedReferredApplications' => $approvedReferredApplications,
            'withdrawals' => $withdrawals,
            'filters' => [
                'app_status' => $request->get('app_status', ''),
                'app_search' => $request->get('app_search', ''),
                'app_start_date' => $request->get('app_start_date', ''),
                'app_end_date' => $request->get('app_end_date', ''),
                'withdrawal_status' => $request->get('withdrawal_status', ''),
                'withdrawal_search' => $request->get('withdrawal_search', ''),
                'withdrawal_start_date' => $request->get('withdrawal_start_date', ''),
                'withdrawal_end_date' => $request->get('withdrawal_end_date', ''),
            ],
        ]);
    }

    public function storeWithdrawal(Request $request)
    {
        $request->validate([
            'amount' => ['required', 'numeric', 'min:1', function ($attribute, $value, $fail) use ($request) {
                if ($value > $request->user()->commission_balance) {
                    $fail('The requested amount exceeds your available commission balance.');
                }
            }],
            'method' => 'required|string|in:bkash,nagad,rocket,office_cash',
            'mobile_number' => 'nullable|string|max:20',
        ]);

        $user = $request->user();

        // Generate withdrawal_id
        $latestWithdrawal = Withdrawal::whereNotNull('withdrawal_id')->latest('id')->first();
        $nextId = $latestWithdrawal ? (int) substr($latestWithdrawal->withdrawal_id, 3) + 1 : 101;
        $withdrawalId = 'wdr' . $nextId;

        // Create withdrawal request
        Withdrawal::create([
            'user_id' => $user->id,
            'withdrawal_id' => $withdrawalId,
            'amount' => $request->amount,
            'method' => $request->method,
            'mobile_number' => $request->mobile_number,
            'status' => 'pending',
            'request_date' => now(),
        ]);

        // Deduct the amount from the user's commission balance
        $user->commission_balance -= $request->amount;
        $user->save();

        

        return redirect()->back()->with('success', 'Withdrawal request submitted successfully.');
    }
}