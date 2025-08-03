<?php

// app/Http/Controllers/Dashboard/CourseListController.php
namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\CourseList;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class CourseListController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        $sort = $request->input('sort', 'created_at');
        $direction = $request->input('direction', 'desc');

        $courses = CourseList::when($search, function ($query, $search) {
            $query->where('title', 'like', "%{$search}%")
                  ->orWhere('course_id', 'like', "%{$search}%");
        })->orderBy($sort, $direction)
          ->paginate(10)
          ->withQueryString();

        return Inertia::render('Dashboard/CourseList/Index', [
            'courses' => $courses,
            'filters' => $request->only('search', 'sort', 'direction'),
        ]);
    }

    public function create() { return Inertia::render('Dashboard/CourseList/Create'); }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'course_id' => 'nullable|string|max:255|unique:courses_list,course_id',
            'description' => 'nullable|string',
            'duration' => 'nullable|string|max:255',
            'course_fee' => 'nullable|string|max:255',
            'category' => 'required|string|max:255',
            'lessons' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'discount' => 'nullable|numeric',
            'referral_commission' => 'required|numeric',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('course_images', 'public');
        }

        CourseList::create($data);

        return redirect()->route('dashboard.course-list.index')->with('success', 'Course created.');
    }

    public function edit(CourseList $courseList)
    {
        return Inertia::render('Dashboard/CourseList/Edit', [
            'course' => $courseList,
        ]);
    }

    public function update(Request $request, CourseList $courseList)
    {
        \Log::info('Incoming request data:', $request->all());

        $rules = [
            'title' => 'required|string|max:255',
            'course_id' => 'nullable|string|max:255|unique:courses_list,course_id,' . $courseList->id,
            'description' => 'nullable|string',
            'duration' => 'nullable|string|max:255',
            'course_fee' => 'nullable|string|max:255',
            'category' => 'required|string|max:255',
            'lessons' => 'required|string',
            'discount' => 'nullable|numeric',
            'referral_commission' => 'required|numeric',
        ];

        // Conditionally add image validation rule
        if ($request->hasFile('image')) {
            $rules['image'] = 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048';
        }

        $data = $request->validate($rules);

        // Handle image update
        if ($request->hasFile('image')) {
            // Delete old image if it exists
            if ($courseList->image) {
                Storage::disk('public')->delete($courseList->image);
            }
            // Store new image
            $data['image'] = $request->file('image')->store('course_images', 'public');
        } elseif ($request->input('image_cleared') === 'true') {
            // Image was explicitly cleared by the user
            if ($courseList->image) {
                Storage::disk('public')->delete($courseList->image);
            }
            $data['image'] = null;
        }

        \Log::info('Data after processing:', $data);

        $courseList->update($data);

        return redirect()->route('dashboard.course-list.index')->with('success', 'Course updated.');
    }

    public function destroy(CourseList $courseList)
    {
        if ($courseList->image) {
            Storage::disk('public')->delete($courseList->image);
        }

        $courseList->delete();

        return back()->with('success', 'Course deleted.');
    }
}