from django.conf.urls.static import static
from django.conf import settings
from django.urls import path
from . import views
from django.contrib.auth.views import LogoutView


urlpatterns = [
    path('', views.index, name="index"),
    path('login/', views.RudiLoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(next_page='index'), name='logout'),
    path('cadastroRudieiro/', views.cadastroRudieiro, name='cadastroRudieiro'),
    path('cadastroParceiro/', views.cadastroParceiro, name='cadastroParceiro'),
    path('cadastroEmpresa/', views.cadastroEmpresa, name='cadastroEmpresa'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
