<?php

namespace App\Mail;

use App\Models\ContactMessageReply;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactMessageReplyMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public ContactMessageReply $reply
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->reply->subject,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.contact-message-reply',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
