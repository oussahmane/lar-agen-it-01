<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;
use App\Mail\ContactMessageConfirmation;
use App\Models\Customer;

class ContactMessageController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'company' => ['nullable', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:40'],
            'subject' => ['nullable', 'string', 'max:255'],
            'service' => [
                'required',
                'string',
                'in:Solutions IT,Téléphonie et collaboration,Équipements,Infrastructure IT,Systèmes de sécurité,Affichage,Autre',
            ],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ]);

        $customer = Customer::updateOrCreate(
            ['email' => $validated['email']],
            [
                'name' => $validated['name'],
                'company' => $validated['company'] ?? null,
                'phone' => $validated['phone'] ?? null,
            ]
        );

        // Save the contact message first.
        $contactMessage = ContactMessage::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'company' => $validated['company'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'subject' => $validated['subject'] ?? null,
            'service' => $validated['service'],
            'message' => $validated['message'],
            'status' => 'new',
            'customer_id' => $customer->id,
        ]);

        // Send notification email.
        try {
            Mail::to(config('services.contact_notification_email'))
                ->send(new ContactMessageReceived($contactMessage));
        } catch (Throwable $e) {
            Log::error('DZ IT contact notification email failed', [
                'contact_message_id' => $contactMessage->id,
                'error' => $e->getMessage(),
            ]);
        }

        // Send confirmation email to the visitor.
        try {
            Mail::to($contactMessage->email)
                ->send(new ContactMessageConfirmation($contactMessage));
        } catch (Throwable $e) {
            Log::error('DZ IT visitor confirmation email failed', [
                'contact_message_id' => $contactMessage->id,
                'error' => $e->getMessage(),
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Votre demande a été envoyée avec succès.',
        ], 201);
    }
}
