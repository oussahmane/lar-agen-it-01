<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Confirmation de réception - DZ IT</title>
</head>
<body style="margin:0; padding:30px; font-family:Arial,sans-serif; color:#333; line-height:1.7; background:#f5f7f7;">

    <div style="max-width:600px; margin:auto; padding:30px; background:#ffffff; border-radius:8px;">

        <h2 style="color:#087f70;">DZ IT</h2>

        <h3>Bonjour {{ $contactMessage->name }},</h3>

        <p>
            Nous vous remercions d'avoir contacté DZ IT.
        </p>

        <p>
            Nous avons bien reçu votre demande concernant :
            <strong>{{ $contactMessage->service }}</strong>.
        </p>

        <p>
            Notre équipe prendra connaissance de votre message et vous répondra dans les meilleurs délais.
        </p>

        <p>
            Merci de votre confiance.
        </p>

        <p>
            Cordialement,<br>
            <strong>L'équipe DZ IT</strong>
        </p>

        <hr style="border:none; border-top:1px solid #eeeeee; margin:25px 0;">

        <p style="font-size:12px; color:#888;">
            Ceci est un email automatique. Merci de ne pas répondre directement à ce message.
            <br>
            DZ IT — Solutions informatiques et intégration de systèmes.
        </p>

    </div>

</body>
</html>
