
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>{{ $reply->subject }}</title>
</head>
<body style="margin:0;padding:30px;background:#f5f7f7;font-family:Arial,sans-serif;color:#333;line-height:1.7;">
    <div style="max-width:600px;margin:auto;padding:30px;background:#fff;border-radius:8px;">
        <h2 style="color:#087f70;">DZ IT</h2>

        <p>Bonjour {{ $reply->contactMessage->name }},</p>

        <div style="white-space:pre-line;">
            {{ $reply->body }}
        </div>

        <p>Cordialement,<br><strong>L'équipe DZ IT</strong></p>

        <hr style="border:none;border-top:1px solid #eee;margin:25px 0;">

        <p style="font-size:12px;color:#888;">
            DZ IT — Solutions informatiques et intégration de systèmes.
        </p>
    </div>
</body>
</html>
