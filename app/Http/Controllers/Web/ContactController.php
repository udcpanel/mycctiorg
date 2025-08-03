<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactFormRequest;
use App\Mail\ContactFormMail;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function index()
    {
        return Inertia::render('web/Contact');
    }

    public function send(ContactFormRequest $request)
    {
        $formData = $request->validated();

        Mail::to(config('mail.from.address'))->send(new ContactFormMail($formData));

        return redirect()->back()->with('success', 'Your message has been sent successfully!');
    }
}
