<?php

namespace App\Filament\Resources\ContactMessages\Pages;

use App\Filament\Resources\ContactMessages\ContactMessageResource;
use App\Mail\ContactMessageReplyMail;
use App\Models\ContactMessage;
use Filament\Actions\Action;
use Filament\Actions\DeleteAction;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\EditRecord;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;
use App\Models\ContactMessageReply;
use Filament\Forms\Components\Select;

class EditContactMessage extends EditRecord
{
    protected static string $resource = ContactMessageResource::class;

    public function mount(int|string $record): void
    {
        parent::mount($record);

        $message = $this->getRecord();

        if ($message->status === 'new') {
            $message->update([
                'status' => 'read',
                'read_at' => now(),
            ]);

            $this->refreshFormData([
                'status',
                'read_at',
            ]);
        }
    }

    protected function getHeaderActions(): array
    {
        return [
            Action::make('reply')
                ->label('Reply to customer')
                ->icon('heroicon-o-paper-airplane')
                ->color('success')
                ->modalHeading('Reply to customer')
                ->modalSubmitActionLabel('Send Reply')
                ->schema([
                    TextInput::make('recipient')
                        ->label('Customer email')
                        ->default(fn (ContactMessage $record) => $record->email)
                        ->disabled()
                        ->dehydrated(false),

                    TextInput::make('subject')
                        ->label('Subject')
                        ->required()
                        ->maxLength(255)
                        ->default(fn (ContactMessage $record) =>
                            'Re: ' . ($record->subject ?: 'Votre demande auprès de DZ IT')
                        ),

                    Textarea::make('body')
                        ->label('Your reply')
                        ->required()
                        ->minLength(2)
                        ->maxLength(10000)
                        ->rows(10),
                ])
                ->action(function (array $data, ContactMessage $record): void {
                    $reply = $record->replies()->create([
                        'user_id' => auth()->id(),
                        'recipient_email' => $record->email,
                        'subject' => $data['subject'],
                        'body' => $data['body'],
                        'status' => 'pending',
                    ]);

                    try {
                        Mail::to($reply->recipient_email)
                            ->send(new ContactMessageReplyMail($reply));

                        $reply->update([
                            'status' => 'sent',
                            'sent_at' => now(),
                            'error_message' => null,
                        ]);

                        $record->update([
                            'status' => 'replied',
                            'read_at' => $record->read_at ?? now(),
                        ]);

                        Notification::make()
                            ->title('Reply sent successfully')
                            ->success()
                            ->send();

                    } catch (Throwable $e) {
                        $reply->update([
                            'status' => 'failed',
                            'error_message' => $e->getMessage(),
                        ]);

                        Log::error('DZ IT customer reply email failed', [
                            'contact_message_id' => $record->id,
                            'reply_id' => $reply->id,
                            'error' => $e->getMessage(),
                        ]);

                        Notification::make()
                            ->title('Reply could not be sent')
                            ->body('The reply was saved, but the email could not be sent.')
                            ->danger()
                            ->send();
                    }
                }),



            Action::make('retryFailedReply')
                ->label('Retry failed reply')
                ->icon('heroicon-o-arrow-path')
                ->color('warning')
                ->modalHeading('Retry failed email')
                ->modalSubmitActionLabel('Retry sending')
                ->visible(fn (ContactMessage $record): bool =>
                    $record->replies()->where('status', 'failed')->exists()
                )
                ->schema([
                    Select::make('reply_id')
                        ->label('Failed reply')
                        ->options(fn (ContactMessage $record): array =>
                            $record->replies()
                                ->where('status', 'failed')
                                ->orderByDesc('created_at')
                                ->get()
                                ->mapWithKeys(fn ($reply) => [
                                    $reply->id => $reply->subject . ' — ' .
                                        $reply->recipient_email . ' (#' . $reply->id . ')',
                                ])
                                ->all()
                        )
                        ->required(),
                ])
                ->action(function (array $data, ContactMessage $record): void {

                    // Retrieve the existing failed reply.
                    $reply = $record->replies()
                        ->whereKey($data['reply_id'])
                        ->where('status', 'failed')
                        ->firstOrFail();

                    // Reuse the same database record.
                    $reply->update([
                        'status' => 'pending',
                        'error_message' => null,
                    ]);

                    try {
                        Mail::to($reply->recipient_email)
                            ->send(new ContactMessageReplyMail($reply));

                        $reply->update([
                            'status' => 'sent',
                            'sent_at' => now(),
                            'error_message' => null,
                        ]);

                        $record->update([
                            'status' => 'replied',
                            'read_at' => $record->read_at ?? now(),
                        ]);

                        Notification::make()
                            ->title('Reply successfully resent')
                            ->success()
                            ->send();

                    } catch (Throwable $e) {

                        $reply->update([
                            'status' => 'failed',
                            'error_message' => $e->getMessage(),
                        ]);

                        Log::error('DZ IT failed reply retry', [
                            'contact_message_id' => $record->id,
                            'reply_id' => $reply->id,
                            'error' => $e->getMessage(),
                        ]);

                        Notification::make()
                            ->title('Retry failed')
                            ->body('The existing reply could not be sent. You can try again.')
                            ->danger()
                            ->send();
                    }
                }),


            DeleteAction::make(),
        ];
    }
}
