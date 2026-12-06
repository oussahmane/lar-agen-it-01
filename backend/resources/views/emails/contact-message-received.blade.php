
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Nouvelle demande de contact</title>
</head>
<body style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
    <h2 style="color: #087f70;">Nouvelle demande de contact</h2>

    <p>Une nouvelle demande a été envoyée depuis le site web DZ IT.</p>

    <hr>

    <p><strong>Nom :</strong> {{ $contactMessage->name }}</p>
    <p><strong>Email :</strong> {{ $contactMessage->email }}</p>
    <p><strong>Entreprise :</strong> {{ $contactMessage->company ?: 'Non renseignée' }}</p>
    <p><strong>Téléphone :</strong> {{ $contactMessage->phone ?: 'Non renseigné' }}</p>
    <p><strong>Service :</strong> {{ $contactMessage->service }}</p>
    <p><strong>Objet :</strong> {{ $contactMessage->subject ?: 'Non renseigné' }}</p>

    <h3>Message :</h3>
    <p style="white-space: pre-line;">{{ $contactMessage->message }}</p>

    <hr>

    <p style="font-size: 12px; color: #777;">
        Notification automatique — DZ IT Website
    </p>
</body>
</html>
