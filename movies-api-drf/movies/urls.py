from rest_framework.routers import SimpleRouter

from .views import MovieViewSet, StreamingChannelViewSet

app_name = 'movies'


router = SimpleRouter()
router.register('movies', MovieViewSet, basename='movies')
router.register('streaming', StreamingChannelViewSet, basename='streamingchannel')

urlpatterns = router.urls
