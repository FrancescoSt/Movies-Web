from django.contrib import admin
from django.contrib.auth.views import LogoutView
from django.urls import path
from django.urls.conf import include
from django.views.generic import TemplateView
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

from movies.views import PasswordResetDirettoView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include('movies.urls')),
    path('api/v1/auth/', include('rest_framework.urls')),
    path('api/v1/dj-rest-auth/', include('dj_rest_auth.urls')),
    path('api/v1/dj-rest-auth/registration/', include('dj_rest_auth.registration.urls')),
    # Password dimenticata: nuova password impostata subito, senza email
    path('api/v1/password-reset/', PasswordResetDirettoView.as_view(), name='password_reset_diretto'),
    path("api/schema", SpectacularAPIView.as_view(), name="schema"),
    path("api/schema/swagger-ui", SpectacularSwaggerView.as_view(url_name="schema"), name="swagger-ui"),
    path('auth/', include('drf_social_oauth2.urls', namespace='drf')),
    path('social/', include('social_django.urls', namespace='social')),
    path('', TemplateView.as_view(template_name='homepage.html'), name='home'),
    path('logout/', LogoutView.as_view(next_page='homepage.html'), name='logout'), 
 
]
