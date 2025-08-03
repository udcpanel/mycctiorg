<?php
namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Batch;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BatchController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->only('search', 'sort', 'direction');
        $query = Batch::query();

        if ($filters['search'] ?? false) {
            $query->where('batch_name', 'like', '%' . $filters['search'] . '%')
                  ->orWhere('batch_number', 'like', '%' . $filters['search'] . '%');
        }

        if ($filters['sort'] ?? false) {
            $query->orderBy($filters['sort'], $filters['direction'] ?? 'asc');
        } else {
            $query->latest();
        }

        return Inertia::render('Dashboard/Batches/Index', [
            'batches' => $query->paginate(10)->withQueryString(),
            'filters' => $filters,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'batch_number' => 'required|unique:batches,batch_number',
            'batch_name' => 'required',
            'batch_session' => 'required',
            'admission_start_date' => 'nullable|date',
            'admission_end_date' => 'nullable|date',
            'is_admission_ongoing' => 'boolean',
        ]);

        Batch::create($validated);

        return redirect()->route('dashboard.batches.index')->with('success', 'Batch created successfully.');
    }

    public function update(Request $request, Batch $batch)
    {
        $validated = $request->validate([
            'batch_number' => 'required|unique:batches,batch_number,' . $batch->id,
            'batch_name' => 'required',
            'batch_session' => 'required',
            'admission_start_date' => 'nullable|date',
            'admission_end_date' => 'nullable|date',
            'is_admission_ongoing' => 'boolean',
        ]);

        $batch->update($validated);

        return redirect()->route('dashboard.batches.index')->with('success', 'Batch updated successfully.');
    }

    public function destroy(Batch $batch)
    {
        $batch->delete();

        return redirect()->route('dashboard.batches.index')->with('success', 'Batch deleted successfully.');
    }
}
