<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Withdrawal;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;

class WithdrawalController extends Controller
{
    public function index(Request $request)
    {
        $query = Withdrawal::query();

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('withdrawal_id', 'like', "%{$search}%")
                            ->orWhere('method', 'like', "%{$search}%")
                            ->orWhere('mobile_number', 'like', "%{$search}%")
                            ->orWhereHas('user', function ($userQuery) use ($search) {
                                $userQuery->where('name', 'like', "%{$search}%")
                                    ->orWhere('student_id', 'like', "%{$search}%");
                            });
            });
        }

        if ($request->filled('start_date') && $request->filled('end_date')) {
            $query->whereBetween('request_date', [$request->input('start_date'), $request->input('end_date')]);
        }

        $withdrawals = $query->with(['user', 'approvedBy'])
            ->orderBy('request_date', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Dashboard/Withdrawals/Index', [
            'withdrawals' => $withdrawals,
            'filters' => $request->all(),
        ]);
    }

    public function approve(Withdrawal $withdrawal)
    {
        if ($withdrawal->status !== 'pending') {
            return back()->with('error', 'Withdrawal request has already been processed.');
        }

        $withdrawal->status = 'approved';
        $withdrawal->approved_date = now();
        $withdrawal->approved_by = auth()->id();
        $withdrawal->save();

        return back()->with('success', 'Withdrawal request approved.');
    }

    public function reject(Withdrawal $withdrawal)
    {
        if ($withdrawal->status !== 'pending') {
            return back()->with('error', 'Withdrawal request has already been processed.');
        }

        $withdrawal->status = 'rejected';
        $withdrawal->save();

        // Return the amount to the user's commission balance
        $user = $withdrawal->user;
        $user->commission_balance += $withdrawal->amount;
        $user->save();

        return back()->with('success', 'Withdrawal request rejected and amount returned to user.');
    }

    public function exportPdf(Request $request)
    {
        $query = Withdrawal::query();

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('withdrawal_id', 'like', "%{$search}%")
                            ->orWhere('method', 'like', "%{$search}%")
                            ->orWhere('mobile_number', 'like', "%{$search}%")
                            ->orWhereHas('user', function ($userQuery) use ($search) {
                                $userQuery->where('name', 'like', "%{$search}%")
                                    ->orWhere('student_id', 'like', "%{$search}%");
                            });
            });
        }

        if ($request->filled('start_date') && $request->filled('end_date')) {
            $query->whereBetween('request_date', [$request->input('start_date'), $request->input('end_date')]);
        }

        $withdrawals = $query->with(['user', 'approvedBy'])
            ->orderBy('request_date', 'desc')
            ->get();

        $filters = $request->all();

        $pdf = Pdf::loadView('pdfs.withdrawals', compact('withdrawals', 'filters'));
        return $pdf->stream('withdrawal_requests.pdf');
    }

    public function exportReceipt(Withdrawal $withdrawal)
    {
        if ($withdrawal->status !== 'approved') {
            return back()->with('error', 'Receipt can only be generated for approved withdrawals.');
        }

        $withdrawal->load(['user', 'approvedBy']);

        $pdf = Pdf::loadView('pdfs.receipt', compact('withdrawal'));
        return $pdf->stream('withdrawal_receipt_' . $withdrawal->withdrawal_id . '.pdf');
    }
}
