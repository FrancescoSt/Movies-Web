from dj_rest_auth.registration.serializers import RegisterSerializer
from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Movie, StreamingChannel

__all__ = [
    "MovieSerializer",
    "StreamingChannelSerializer",
    "PasswordResetDirettoSerializer",
    "RegistrazioneSerializer",
]

class StreamingChannelSerializer(serializers.ModelSerializer):
    class Meta:
        model = StreamingChannel
        fields = ['id', 'name']

    def validate_name(self, name):
        # Nome senza spazi iniziali/finali e unico, senza distinguere
        # maiuscole/minuscole ("Netflix" e "netflix" sono lo stesso canale)
        name = name.strip()
        esistenti = StreamingChannel.objects.filter(name__iexact=name)
        if self.instance is not None:
            esistenti = esistenti.exclude(pk=self.instance.pk)  # in modifica escludo se stesso
        if esistenti.exists():
            raise serializers.ValidationError('Esiste già un canale di streaming con questo nome.')
        return name


class MovieSerializer(serializers.ModelSerializer):
    # in lettura: lista di oggetti {id, name}
    streaming_channels = StreamingChannelSerializer(many=True, read_only=True)
    # in scrittura: lista di id dei canali, es. "streaming_channel_ids": [1, 3]
    streaming_channel_ids = serializers.PrimaryKeyRelatedField(
        source='streaming_channels',
        queryset=StreamingChannel.objects.all(),
        many=True,
        write_only=True,
        required=False,
    )

    class Meta:
        model = Movie
        fields = [
            'id',
            'title',
            'subtitle',
            'director',
            'description',
            'streaming_channels',
            'streaming_channel_ids',
        ]

class PasswordResetDirettoSerializer(serializers.Serializer):
    """Password dimenticata senza email: l'utente indica la sua email
    e sceglie subito la nuova password (due volte)."""
    email = serializers.EmailField()
    new_password1 = serializers.CharField(write_only=True)
    new_password2 = serializers.CharField(write_only=True)

    def validate(self, data):
        from django.contrib.auth import get_user_model
        from django.contrib.auth.password_validation import validate_password
        from django.core.exceptions import ValidationError as DjangoValidationError

        user = get_user_model().objects.filter(email__iexact=data['email']).first()
        if user is None:
            raise serializers.ValidationError(
                {'email': ['Nessun utente registrato con questa email.']}
            )
        if data['new_password1'] != data['new_password2']:
            raise serializers.ValidationError(
                {'new_password2': ['Le due password non coincidono.']}
            )
        # Stesse regole della registrazione (lunghezza minima, password comuni, ...)
        try:
            validate_password(data['new_password1'], user)
        except DjangoValidationError as e:
            raise serializers.ValidationError({'new_password1': list(e.messages)})

        data['user'] = user
        return data

    def save(self):
        user = self.validated_data['user']
        user.set_password(self.validated_data['new_password1'])
        user.save()
        return user


class RegistrazioneSerializer(RegisterSerializer):
    """Registrazione con email unica. Il controllo di dj-rest-auth blocca
    solo le email verificate, ma qui la verifica e' disattivata: controlliamo
    noi tutte le email gia' registrate, senza distinguere maiuscole/minuscole."""

    def validate_email(self, email):
        email = super().validate_email(email)
        if email and get_user_model().objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError('Esiste già un utente registrato con questa email.')
        return email
