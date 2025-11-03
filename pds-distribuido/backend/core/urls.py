from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rudia.views import api as views
from django.conf import settings
from django.conf.urls.static import static
# rudia = aplication, core = project

schema_view = get_schema_view(
    openapi.Info(
        title="API Documentation",
        default_version='v1',
        description="API documentation with Swagger",
        terms_of_service="https://www.google.com/policies/terms/",
        contact=openapi.Contact(email="contact@example.com"),
        license=openapi.License(name="BSD License"),
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
)

router = DefaultRouter()
router.register(r'usuarios/rudiero', views.RudieroViewSet)
router.register(r'cidade', views.CidadeViewSet, basename='cidade')
router.register(r'servico', views.ServicoViewSet, basename='servico')
router.register(r'roteiro', views.RoteiroViewSet, basename='roteiro')
router.register(r'avaliacao', views.AvaliacaoViewSet, basename='avaliacao')

urlpatterns = [
    path("admin/", admin.site.urls),
    path('api/', include(router.urls)),
    path('swagger/', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
    path('redoc/', schema_view.with_ui('redoc', cache_timeout=0), name='schema-redoc'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)