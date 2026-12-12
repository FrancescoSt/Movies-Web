from .models import Movie, StreamingChannel
from .serializers import MovieSerializer, StreamingChannelSerializer, PasswordResetDirettoSerializer
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from .permissions import IsSuperuserOrReadOnly
from drf_spectacular.utils import extend_schema, OpenApiExample, OpenApiTypes

# Create your views here.

BAD_REQUEST_RESPONSE = OpenApiExample(
    "Bad Request",
    value={"message": "Bad request."},
    status_codes=["400"],
)

@extend_schema(
    responses={
        200: MovieSerializer,
        400: OpenApiTypes.OBJECT
    },
    examples=[BAD_REQUEST_RESPONSE]
)

class MovieViewSet(viewsets.ModelViewSet):
    queryset = Movie.objects.all()
    serializer_class = MovieSerializer
    def perform_create(self, serializer):
        user = self.request.user
        serializer.save(owner=user if user.is_authenticated else None)

@extend_schema(
    responses={
        200: StreamingChannel,
        400: OpenApiTypes.OBJECT
    },
    examples=[BAD_REQUEST_RESPONSE]
)

class StreamingChannelViewSet(viewsets.ModelViewSet):
    queryset = StreamingChannel.objects.all()
    serializer_class = StreamingChannelSerializer
    permission_classes = (IsSuperuserOrReadOnly,)


class PasswordResetDirettoView(APIView):
    """Password dimenticata: imposta subito la nuova password, senza email.
    Aperta a tutti (l'utente non è loggato) e senza autenticazione, così un
    vecchio token rimasto nel browser non provoca un 401."""
    permission_classes = (AllowAny,)
    authentication_classes = ()

    @extend_schema(request=PasswordResetDirettoSerializer, responses={200: OpenApiTypes.OBJECT})
    def post(self, request):
        serializer = PasswordResetDirettoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'detail': 'Password reimpostata.'})

