
<div class="space-y-5">

    {{-- Original customer message --}}
    <div class="rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
                <strong class="text-gray-900 dark:text-white">
                    {{ $record->name }}
                </strong>
                <div class="text-sm text-gray-500">
                    {{ $record->email }}
                </div>
            </div>

            <span class="text-xs text-gray-500">
                {{ $record->created_at?->format('d/m/Y H:i') }}
            </span>
        </div>

        <div class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Original customer message
        </div>

        <div class="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {{ $record->message }}
        </div>
    </div>

    {{-- Replies --}}
    @forelse ($record->replies as $reply)

        <div class="rounded-xl border border-gray-200 dark:border-gray-700 p-4">

            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">

                <div>
                    <strong class="text-gray-900 dark:text-white">
                        DZ IT
                    </strong>

                    <div class="text-sm text-gray-500">
                        To: {{ $reply->recipient_email }}
                    </div>
                </div>

                <div class="flex items-center gap-2">

                    @if ($reply->status === 'sent')
                        <span class="text-xs rounded-full px-3 py-1 bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400">
                            Sent
                        </span>
                    @elseif ($reply->status === 'failed')
                        <span class="text-xs rounded-full px-3 py-1 bg-danger-100 text-danger-700 dark:bg-danger-500/20 dark:text-danger-400">
                            Failed
                        </span>
                    @else
                        <span class="text-xs rounded-full px-3 py-1 bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400">
                            Pending
                        </span>
                    @endif

                    <span class="text-xs text-gray-500">
                        {{ $reply->sent_at?->format('d/m/Y H:i') ?? $reply->created_at?->format('d/m/Y H:i') }}
                    </span>

                </div>
            </div>

            <div class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {{ $reply->subject }}
            </div>

            <div class="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {{ $reply->body }}
            </div>

            @if ($reply->user)
                <div class="mt-3 text-xs text-gray-500">
                    Sent by: {{ $reply->user->name }}
                </div>
            @endif

            @if ($reply->status === 'failed' && $reply->error_message)
                <div class="mt-3 rounded-lg bg-danger-50 dark:bg-danger-500/10 p-3 text-sm text-danger-700 dark:text-danger-400">
                    {{ $reply->error_message }}
                </div>
            @endif

        </div>

    @empty

        <div class="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-6 text-center">
            <p class="text-sm text-gray-500">
                No replies have been sent yet.
            </p>
        </div>

    @endforelse

</div>
