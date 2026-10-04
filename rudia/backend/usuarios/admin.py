from django.contrib import admin

from .models import Parceiro, Rudiero, Usuario

admin.site.register(Usuario)
admin.site.register(Parceiro)
admin.site.register(Rudiero)
